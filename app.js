(function () {
  "use strict";

  const STORAGE_KEY = "nmai_quiz_progress_v1";
  const SESSIONS_STORAGE_KEY = "nmai_quiz_sessions_v1";
  const LEGACY_SESSION_KEY = "nmai_quiz_active_session_v1";
  const SCHEME_KEY = "color-scheme";

  const CHAPTER_META = [
    {
      chapter: "1",
      key: "chuong1",
      title: "Chương 1: Giải quyết vấn đề bằng tìm kiếm",
      subtitle: "Không gian trạng thái, BFS, UCS, DFS, IDS, Tìm kiếm 2 hướng, Tham lam, A*, IDA*, Heuristic",
      expectedCount: 60
    },
    {
      chapter: "2a",
      key: "chuong2a",
      title: "Chương 2A: Logic mệnh đề (Propositional Logic)",
      subtitle: "Cú pháp, Ngữ nghĩa, Bảng chân lý, Luật De Morgan, CNF, Modus Ponens/Tollens, Phép giải",
      expectedCount: 35
    },
    {
      chapter: "2b",
      key: "chuong2b",
      title: "Chương 2B: Logic vị từ (Predicate Logic)",
      subtitle: "Lượng từ ∀/∃, Dịch câu, Phép thế, Hợp nhất (MGU), Suy diễn tiến/lùi, Skolem & Phản chứng",
      expectedCount: 45
    },
    {
      chapter: "3",
      key: "chuong3",
      title: "Chương 3: Suy diễn xác suất & Mạng Bayes",
      subtitle: "Tiên đề xác suất, Quy tắc Bayes, Chuẩn hóa, Mạng Bayes, d-phân cách, Polytree, Lấy mẫu",
      expectedCount: 50
    },
    {
      chapter: "4",
      key: "chuong4",
      title: "Chương 4: Học máy (Machine Learning)",
      subtitle: "Cây quyết định ID3 (Entropy, IG), C4.5, Overfitting, Naive Bayes (Laplace, Gauss), k-NN",
      expectedCount: 50
    }
  ];

  function formatChapterLabel(ch) {
    return `Chương ${String(ch).toUpperCase()}`;
  }

  // State
  let allQuestions = [];
  let questionsById = new Map();
  let progress = loadProgress();

  let currentView = "dashboard";
  let session = null; // { key, mode: 'practice'|'exam', title, questions, index, selections: Map<id, number[]>, checked: Map<id, boolean>, hasTimer, timerSecondsLeft, timerId, startTime }
  let savedSessions = loadSavedSessions();
  let lastExamResult = null;
  let pendingDialogCallback = null;
  let pendingDialogAltCallback = null;
  let setupState = {
    countPreset: "50"
  };

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // ---------- Theme Management (dark-mode-toggle guide compliant) ----------
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function applyColorScheme(storedValue) {
    if (storedValue === "light" || storedValue === "dark") {
      colorSchemeMeta.content = storedValue;
      document.documentElement.dataset.theme = storedValue;
    } else {
      colorSchemeMeta.content = "light dark";
      delete document.documentElement.dataset.theme;
    }
  }

  function getStoredScheme() {
    try {
      const val = localStorage.getItem(SCHEME_KEY);
      return val === "light" || val === "dark" ? val : null;
    } catch {
      return null;
    }
  }

  function toggleColorScheme() {
    const systemScheme = darkMediaQuery.matches ? "dark" : "light";
    const stored = getStoredScheme();
    const rendered = stored ?? systemScheme;
    const target = rendered === "dark" ? "light" : "dark";

    try {
      if (target === systemScheme) {
        localStorage.removeItem(SCHEME_KEY);
        applyColorScheme(null);
      } else {
        localStorage.setItem(SCHEME_KEY, target);
        applyColorScheme(target);
      }
    } catch {
      applyColorScheme(target);
    }
    announce(target === "dark" ? "Đã chuyển sang giao diện tối" : "Đã chuyển sang giao diện sáng");
  }

  window.addEventListener("storage", (e) => {
    if (e.key === SCHEME_KEY) {
      applyColorScheme(getStoredScheme());
    }
  });

  // ---------- Dialogs (Confirmation & Image Lightbox) ----------
  const confirmDialog = $("#confirm-dialog");
  const lightboxDialog = $("#lightbox-dialog");

  function installLightDismissFallback(dlg) {
    if (!dlg || "closedBy" in HTMLDialogElement.prototype) return;
    const outside = (e) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dlg.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e);
    });
    dlg.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e)) dlg.close();
    });
  }

  installLightDismissFallback(confirmDialog);
  installLightDismissFallback(lightboxDialog);

  if (confirmDialog) {
    confirmDialog.addEventListener("close", () => {
      const val = confirmDialog.returnValue;
      confirmDialog.returnValue = "";
      const okCb = pendingDialogCallback;
      const altCb = pendingDialogAltCallback;
      pendingDialogCallback = null;
      pendingDialogAltCallback = null;
      if (val === "confirm" && typeof okCb === "function") {
        okCb();
      } else if (val === "alt" && typeof altCb === "function") {
        altCb();
      }
    });
  }

  if (lightboxDialog) {
    lightboxDialog.addEventListener("close", () => {
      lightboxDialog.returnValue = "";
    });
  }

  function showConfirm(title, message, okLabel, onConfirm) {
    $("#confirm-dialog-title").textContent = title;
    $("#confirm-dialog-message").textContent = message;
    $("#confirm-dialog-ok").textContent = okLabel || "Xác nhận";
    $("#confirm-dialog-alt")?.classList.add("hidden");
    pendingDialogCallback = onConfirm;
    pendingDialogAltCallback = null;
    confirmDialog.showModal();
  }

  function showChoiceDialog(title, message, okLabel, onConfirm, altLabel, onAlt) {
    $("#confirm-dialog-title").textContent = title;
    $("#confirm-dialog-message").textContent = message;
    $("#confirm-dialog-ok").textContent = okLabel || "Tiếp tục";
    const altBtn = $("#confirm-dialog-alt");
    if (altBtn) {
      altBtn.textContent = altLabel || "Làm mới từ đầu";
      altBtn.classList.remove("hidden");
    }
    pendingDialogCallback = onConfirm;
    pendingDialogAltCallback = onAlt;
    confirmDialog.showModal();
  }

  function openLightbox(src, title) {
    if (!lightboxDialog || !src) return;
    $("#lightbox-image").src = src;
    $("#lightbox-image").alt = title || "Hình minh họa phóng to";
    $("#lightbox-title").textContent = title || "Hình minh họa câu hỏi";
    lightboxDialog.showModal();
  }

  // ---------- Persistence ----------
  function defaultProgress() {
    return {
      attempted: {},
      bookmarks: [],
      examHistory: []
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      return {
        attempted: parsed.attempted && typeof parsed.attempted === "object" ? parsed.attempted : {},
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : []
      };
    } catch {
      return defaultProgress();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota / blocked storage errors gracefully
    }
  }

  function defaultSessionStore() {
    return { runningKey: null, byKey: {} };
  }

  function loadSavedSessions() {
    try {
      const raw = localStorage.getItem(SESSIONS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            runningKey: typeof parsed.runningKey === "string" ? parsed.runningKey : null,
            byKey: parsed.byKey && typeof parsed.byKey === "object" ? parsed.byKey : {}
          };
        }
      }
      const legacyRaw = localStorage.getItem(LEGACY_SESSION_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        localStorage.removeItem(LEGACY_SESSION_KEY);
        if (legacy && Array.isArray(legacy.questions) && legacy.questions.length > 0) {
          const key = legacy.key || "legacy";
          legacy.key = key;
          const migrated = { runningKey: key, byKey: { [key]: legacy } };
          localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(migrated));
          return migrated;
        }
      }
      return defaultSessionStore();
    } catch {
      return defaultSessionStore();
    }
  }

  function saveSessionStore() {
    try {
      localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(savedSessions));
    } catch {
      // Ignore quota / blocked storage errors gracefully
    }
  }

  function serializeSession(s) {
    return {
      key: s.key || "default",
      mode: s.mode,
      title: s.title,
      index: s.index,
      startTime: s.startTime,
      hasTimer: Boolean(s.hasTimer),
      timerSecondsLeft: s.timerSecondsLeft,
      lastSavedAt: Date.now(),
      questions: s.questions.map((q) =>
        Array.isArray(q.optionOrder) ? { id: q.id, optionOrder: q.optionOrder } : { id: q.id }
      ),
      selections: Object.fromEntries(s.selections),
      checked: Object.fromEntries(s.checked)
    };
  }

  function saveActiveSession({ running = true } = {}) {
    if (!session) return;
    const key = session.key || "default";
    session.key = key;
    savedSessions.byKey[key] = serializeSession(session);
    savedSessions.runningKey = running ? key : null;
    saveSessionStore();
  }

  function clearSessionByKey(key) {
    if (!key) return;
    delete savedSessions.byKey[key];
    if (savedSessions.runningKey === key) {
      savedSessions.runningKey = null;
    }
    saveSessionStore();
  }

  function clearAllSavedSessions() {
    savedSessions = defaultSessionStore();
    try {
      localStorage.removeItem(SESSIONS_STORAGE_KEY);
      localStorage.removeItem(LEGACY_SESSION_KEY);
    } catch {
      // Ignore storage errors gracefully
    }
  }

  // ---------- Data Loading ----------
  function initQuestionBank() {
    const data = window.QUIZ_DATA || {};
    const combined = [];
    for (const meta of CHAPTER_META) {
      const arr = Array.isArray(data[meta.key]) ? data[meta.key] : [];
      for (const q of arr) {
        combined.push(q);
      }
    }
    allQuestions = combined;
    questionsById = new Map(allQuestions.map((q) => [q.id, q]));
  }

  // ---------- Utilities ----------
  function announce(msg) {
    const el = $("#live-announcer");
    if (!el) return;
    el.textContent = "";
    requestAnimationFrame(() => {
      el.textContent = msg;
    });
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function arraysEqualAsSet(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    const sa = new Set(a);
    return b.every((x) => sa.has(x));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Safe rich text formatter: protects $...$ and $$...$$ math blocks, formats markdown tables, fenced code, inline code, bold, and line breaks.
  function formatRichText(text) {
    if (!text) return "";
    const mathTokens = [];
    let protectedText = String(text).replace(/\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\n])+?\$/g, (m) => {
      const idx = mathTokens.length;
      mathTokens.push(m);
      return `@@MATH_${idx}@@`;
    });

    const codeTokens = [];
    protectedText = protectedText.replace(/```[\s\S]*?```/g, (m) => {
      const inner = m.replace(/^```[^\n]*\n?/, "").replace(/```$/, "");
      const idx = codeTokens.length;
      codeTokens.push(`<pre><code>${escapeHtml(inner)}</code></pre>`);
      return `@@CODE_${idx}@@`;
    });

    // Split into blocks by double newline or table blocks
    const lines = protectedText.split("\n");
    const outBlocks = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      // Detect markdown table: line has | and next line is separator |---|
      if (
        line.trim().startsWith("|") &&
        i + 1 < lines.length &&
        /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i + 1])
      ) {
        const tableLines = [line];
        i += 2; // skip header + separator
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          tableLines.push(lines[i]);
          i++;
        }
        outBlocks.push(buildHtmlTable(tableLines));
        continue;
      }

      if (line.trim().startsWith("@@CODE_")) {
        outBlocks.push(line.trim());
        i++;
        continue;
      }

      outBlocks.push(formatInline(line));
      i++;
    }

    let html = outBlocks.join("<br>").replace(/<\/table><br>/g, "</table>").replace(/<br><table/g, "<table");
    html = html.replace(/@@CODE_(\d+)@@/g, (_, idx) => codeTokens[Number(idx)]);
    html = html.replace(/@@MATH_(\d+)@@/g, (_, idx) => escapeHtml(mathTokens[Number(idx)]));
    return html;
  }

  function formatExplanation(q) {
    const raw = q?.explanation || "";
    const letters = ["A", "B", "C", "D", "E", "F"];
    const order = Array.isArray(q?.optionOrder) ? q.optionOrder : null;
    const resolved = raw.replace(/\[\[OPT:(\d+)\]\]/g, (_, idxStr) => {
      const origIdx = Number(idxStr);
      const newIdx = order ? order.indexOf(origIdx) : origIdx;
      const letterIdx = newIdx >= 0 ? newIdx : origIdx;
      return letters[letterIdx] || String(letterIdx + 1);
    });
    return formatRichText(resolved);
  }

  function formatInline(raw) {
    let escaped = escapeHtml(raw);
    escaped = escaped.replace(/`([^`]+)`/g, "<code>$1</code>");
    escaped = escaped.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return escaped;
  }

  function buildHtmlTable(tableLines) {
    const parseRow = (r) =>
      r
        .trim()
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((c) => formatInline(c.trim()));

    const headers = parseRow(tableLines[0]);
    const rows = tableLines.slice(1).map(parseRow);

    let html = '<table class="quiz-table"><thead><tr>';
    for (const h of headers) {
      html += `<th scope="col">${h}</th>`;
    }
    html += "</tr></thead><tbody>";
    for (const row of rows) {
      html += "<tr>";
      for (let c = 0; c < headers.length; c++) {
        html += `<td>${row[c] !== undefined ? row[c] : ""}</td>`;
      }
      html += "</tr>";
    }
    html += "</tbody></table>";
    return html;
  }

  function renderMath(targetEl) {
    if (!targetEl || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(targetEl, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        throwOnError: false,
        strict: false
      });
    } catch {
      // Ignore math rendering edge cases
    }
  }

  // ---------- View Navigation ----------
  function setActiveNav(navName) {
    $$(".nav-tab-btn").forEach((btn) => {
      if (btn.dataset.nav === navName) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
  }

  function switchView(viewName) {
    const views = ["dashboard", "exam-setup", "quiz", "result", "stats"];
    for (const v of views) {
      const el = $(`#view-${v}`);
      if (el) el.classList.toggle("hidden", v !== viewName);
    }
    currentView = viewName;

    if (viewName === "dashboard") {
      setActiveNav("dashboard");
      renderDashboard();
    } else if (viewName === "exam-setup") {
      setActiveNav("exam-setup");
      updateSetupSummary();
    } else if (viewName === "stats") {
      setActiveNav("stats");
      renderStats();
    } else {
      setActiveNav("");
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ---------- Dashboard ----------
  function renderResumeBanner() {
    const wrap = $("#dash-resume-wrap");
    const listEl = $("#dash-resume-list");
    if (!wrap || !listEl) return;

    const entries = Object.values(savedSessions.byKey)
      .filter((s) => s && Array.isArray(s.questions) && s.questions.length > 0)
      .sort((a, b) => (b.lastSavedAt || 0) - (a.lastSavedAt || 0));

    if (entries.length === 0) {
      wrap.classList.add("hidden");
      listEl.innerHTML = "";
      return;
    }

    wrap.classList.remove("hidden");
    listEl.innerHTML = "";

    for (const s of entries) {
      const total = s.questions.length;
      const curIdx = Number.isInteger(s.index) ? Math.min(Math.max(0, s.index), total - 1) : 0;
      const answeredCount = s.selections && typeof s.selections === "object" ? Object.keys(s.selections).length : 0;
      const modeTag = s.mode === "exam" ? "Thi thử" : "Luyện tập";
      let timerText = "";
      if (s.mode === "exam" && s.hasTimer && Number.isFinite(s.timerSecondsLeft)) {
        const sec = Math.max(0, s.timerSecondsLeft);
        const mm = String(Math.floor(sec / 60)).padStart(2, "0");
        const ss = String(sec % 60).padStart(2, "0");
        timerText = ` • Còn ${mm}:${ss}`;
      }

      const row = document.createElement("div");
      row.className = "stat-pill rounded-lg px-3.5 py-2.5 border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5";
      row.innerHTML = `
        <div class="min-w-0 space-y-0.5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="badge-warning px-2 py-0.5 rounded-md text-[11px] font-semibold">${modeTag}</span>
            <span class="text-sm font-semibold truncate">${escapeHtml(s.title || "Phiên đang làm")}</span>
          </div>
          <div class="text-xs text-muted tabular-nums">
            Đang ở câu ${curIdx + 1}/${total} • ${answeredCount} câu đã chọn${timerText}
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button type="button" data-discard-session="${escapeHtml(s.key)}" class="btn-outline px-2.5 py-1.5 rounded-lg text-xs font-medium">
            Bỏ phiên
          </button>
          <button type="button" data-resume-session="${escapeHtml(s.key)}" class="btn-primary px-3 py-1.5 rounded-lg text-xs font-semibold">
            Tiếp tục →
          </button>
        </div>
      `;
      listEl.appendChild(row);
    }

    $$("[data-resume-session]").forEach((btn) => {
      btn.addEventListener("click", () => {
        resumeSavedSession(btn.dataset.resumeSession);
      });
    });

    $$("[data-discard-session]").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearSessionByKey(btn.dataset.discardSession);
        renderDashboard();
      });
    });
  }

  function renderDashboard() {
    renderResumeBanner();

    const total = allQuestions.length;
    const attemptedEntries = Object.entries(progress.attempted).filter(([id]) => questionsById.has(id));
    const doneCount = attemptedEntries.length;
    const correctCount = attemptedEntries.filter(([, rec]) => rec.correct).length;
    const wrongCount = attemptedEntries.filter(([, rec]) => !rec.correct).length;
    const bookmarkCount = progress.bookmarks.filter((id) => questionsById.has(id)).length;
    const acc = doneCount > 0 ? Math.round((correctCount / doneCount) * 100) : 0;

    $("#dash-total-q").textContent = total;
    $("#dash-done-q").textContent = doneCount;
    $("#dash-accuracy").textContent = `${acc}%`;
    $("#dash-bookmarks").textContent = `${bookmarkCount} / ${wrongCount}`;
    $("#mistakes-count-label").textContent = wrongCount;
    $("#bookmarks-count-label").textContent = bookmarkCount;

    $("#quick-mistakes-btn").disabled = wrongCount === 0;
    $("#quick-bookmarks-btn").disabled = bookmarkCount === 0;

    const grid = $("#chapters-grid");
    grid.innerHTML = "";

    for (const meta of CHAPTER_META) {
      const chQuestions = allQuestions.filter((q) => String(q.chapter) === meta.chapter);
      const chTotal = chQuestions.length;
      const chDone = chQuestions.filter((q) => progress.attempted[q.id]).length;
      const chCorrect = chQuestions.filter((q) => progress.attempted[q.id]?.correct).length;
      const pct = chTotal > 0 ? Math.round((chDone / chTotal) * 100) : 0;
      const chAcc = chDone > 0 ? Math.round((chCorrect / chDone) * 100) : 0;

      const row = document.createElement("div");
      row.className = "chapter-row rounded-xl px-4 py-3.5 sm:px-5 border flex flex-col lg:flex-row lg:items-center justify-between gap-3.5";
      const cleanTitle = meta.title.replace(/^Chương [^:]+:\s*/, "");
      const pausedCh = savedSessions.byKey[`practice:ch:${meta.chapter}`];
      const pausedBadge =
        pausedCh && Array.isArray(pausedCh.questions) && pausedCh.questions.length > 0
          ? `<span class="badge-warning px-2 py-0.5 rounded-md text-[11px] font-semibold tabular-nums">Đang dở: ${Math.min((pausedCh.index || 0) + 1, pausedCh.questions.length)}/${pausedCh.questions.length}</span>`
          : "";
      row.innerHTML = `
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex flex-wrap items-center gap-2">
            <span class="badge-subtle px-2 py-0.5 rounded-md text-[11px] font-semibold tabular-nums">${formatChapterLabel(meta.chapter)}</span>
            <h3 class="font-semibold text-sm sm:text-[15px] leading-snug truncate">${escapeHtml(cleanTitle)}</h3>
            <span class="text-xs text-muted tabular-nums">· ${chTotal} câu</span>
            ${pausedBadge}
          </div>
          <p class="text-xs text-muted truncate">${escapeHtml(meta.subtitle)}</p>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-3 shrink-0">
          <div class="sm:w-40 space-y-1.5">
            <div class="flex justify-between text-[11px] text-muted tabular-nums">
              <span>${chDone}/${chTotal} đã làm</span>
              <span>${chAcc}% đúng</span>
            </div>
            <div class="w-full h-1.5 rounded-full progress-track overflow-hidden">
              <div class="h-full progress-fill" style="width: ${pct}%"></div>
            </div>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-start-chapter-undone="${meta.chapter}" class="btn-ghost px-2.5 py-1.5 rounded-lg text-xs font-medium tabular-nums" ${chDone >= chTotal ? "disabled" : ""}>
              Chưa làm (${chTotal - chDone})
            </button>
            <button type="button" data-start-chapter="${meta.chapter}" class="btn-outline px-3 py-1.5 rounded-lg text-xs font-semibold">
              Luyện tập →
            </button>
          </div>
        </div>
      `;
      grid.appendChild(row);
    }

    $$("[data-start-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startFilteredPractice(btn.dataset.startChapter, false);
      });
    });

    $$("[data-start-chapter-undone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startFilteredPractice(btn.dataset.startChapterUndone, true);
      });
    });
  }

  function applyOptionOrder(q, order) {
    if (!Array.isArray(order) || order.length !== q.options.length) return q;
    const valid = order.every((origIdx) => Number.isInteger(origIdx) && origIdx >= 0 && origIdx < q.options.length);
    if (!valid || new Set(order).size !== q.options.length) return q;
    const correctSet = new Set(q.correctAnswers);
    const newOptions = [];
    const newCorrectAnswers = [];
    order.forEach((origIdx, newIdx) => {
      newOptions.push(q.options[origIdx]);
      if (correctSet.has(origIdx)) newCorrectAnswers.push(newIdx);
    });
    return {
      ...q,
      options: newOptions,
      correctAnswers: newCorrectAnswers,
      optionOrder: order
    };
  }

  function prepareSessionQuestions(list, { shuffleQuestions = false, shuffleOptions = false } = {}) {
    let prepared = list.map((q) => {
      if (!shuffleOptions || !Array.isArray(q.options) || q.options.length <= 1) {
        return q;
      }
      const order = shuffleArray(q.options.map((_, i) => i));
      return applyOptionOrder(q, order);
    });
    if (shuffleQuestions) {
      prepared = shuffleArray(prepared);
    }
    return prepared;
  }

  function startFilteredPractice(chapterId, onlyUndone) {
    const key = onlyUndone
      ? `practice:undone:${chapterId || "all"}`
      : chapterId
        ? `practice:ch:${chapterId}`
        : "practice:all";

    startOrPromptResume(key, () => {
      const cat = $("#filter-category").value;
      const diff = $("#filter-difficulty").value;
      const type = $("#filter-type").value;
      const doShuffleQ = $("#filter-shuffle").checked;
      const doShuffleOpt = $("#filter-shuffle-options")?.checked || false;

      const list = allQuestions.filter((q) => {
        if (chapterId && String(q.chapter) !== String(chapterId)) return false;
        if (cat !== "all" && q.category !== cat) return false;
        if (diff !== "all" && q.difficulty !== diff) return false;
        if (type !== "all" && q.type !== type) return false;
        if (onlyUndone && progress.attempted[q.id]) return false;
        return true;
      });

      if (list.length === 0) {
        showConfirm("Không tìm thấy câu hỏi", "Không có câu hỏi nào khớp với bộ lọc hiện tại. Hãy nới lỏng bộ lọc và thử lại.", "Đóng", null);
        return;
      }

      const prepared = prepareSessionQuestions(list, {
        shuffleQuestions: doShuffleQ,
        shuffleOptions: doShuffleOpt
      });
      const title = chapterId ? `Luyện tập ${formatChapterLabel(chapterId)}` : "Luyện tập Tổng hợp";
      beginSession({ key, mode: "practice", title, questions: prepared, durationMinutes: 0 });
    });
  }

  // ---------- Exam / Quiz Setup Logic ----------
  function getSetupFilteredPool() {
    const cat = $("#setup-filter-category")?.value || "all";
    const diff = $("#setup-filter-difficulty")?.value || "all";
    const selectedChapters =
      setupState.countPreset === "by-chapter"
        ? $$('input[name="exam-chapters"]:checked').map((cb) => cb.value)
        : null;

    return allQuestions.filter((q) => {
      if (selectedChapters && !selectedChapters.includes(String(q.chapter))) return false;
      if (cat !== "all" && q.category !== cat) return false;
      if (diff !== "all" && q.difficulty !== diff) return false;
      return true;
    });
  }

  function updateSetupSummary() {
    const summaryEl = $("#setup-summary-text");
    const startBtn = $("#setup-start-btn");
    if (!summaryEl || !startBtn) return;

    const sessionMode = document.querySelector('input[name="setup-session-mode"]:checked')?.value || "practice";
    const orderMode = document.querySelector('input[name="setup-order-mode"]:checked')?.value || "sequential";
    const durationWrap = $("#setup-duration-wrap");
    if (durationWrap) {
      durationWrap.classList.toggle("hidden", sessionMode !== "exam");
    }

    const chaptersPanel = $("#setup-chapters-panel");
    if (chaptersPanel) {
      chaptersPanel.classList.toggle("hidden", setupState.countPreset !== "by-chapter");
    }

    const pool = getSetupFilteredPool();
    if (setupState.countPreset === "by-chapter") {
      const checkedCount = $$('input[name="exam-chapters"]:checked').length;
      if (checkedCount === 0) {
        summaryEl.textContent = "Vui lòng tích chọn ít nhất 1 chương.";
        startBtn.disabled = true;
        return;
      }
    }

    let targetCount = pool.length;
    if (setupState.countPreset === "25" || setupState.countPreset === "50" || setupState.countPreset === "100") {
      targetCount = Math.min(Number(setupState.countPreset), pool.length);
    }

    const orderText = orderMode === "random" ? "Ngẫu nhiên" : "Theo thứ tự";
    const modeText = sessionMode === "exam" ? "Thi thử" : "Luyện tập";
    summaryEl.textContent = `Sẵn sàng: ${targetCount} / ${pool.length} câu (${modeText} • ${orderText})`;
    startBtn.disabled = targetCount === 0;
  }

  function buildSetupQuestions() {
    const orderMode = document.querySelector('input[name="setup-order-mode"]:checked')?.value || "sequential";
    const shuffleQ = $("#setup-shuffle-questions")?.checked || false;
    const shuffleOpt = $("#setup-shuffle-options")?.checked || false;

    const pool = getSetupFilteredPool();
    if (pool.length === 0) return [];

    let count = pool.length;
    if (setupState.countPreset === "25" || setupState.countPreset === "50" || setupState.countPreset === "100") {
      count = Math.min(Number(setupState.countPreset), pool.length);
    }

    let picked;
    if (orderMode === "random") {
      // Sample randomly from the filtered bank
      if (shuffleQ) {
        picked = shuffleArray(pool).slice(0, count);
      } else {
        const pickedIds = new Set(shuffleArray(pool).slice(0, count).map((q) => q.id));
        picked = pool.filter((q) => pickedIds.has(q.id));
      }
    } else {
      // Sequential from start to end of the filtered list
      picked = pool.slice(0, count);
      if (shuffleQ) {
        picked = shuffleArray(picked);
      }
    }

    return prepareSessionQuestions(picked, {
      shuffleQuestions: false,
      shuffleOptions: shuffleOpt
    });
  }

  // ---------- Session Management ----------
  function stopTimer() {
    if (session && session.timerId) {
      clearInterval(session.timerId);
      session.timerId = null;
    }
  }

  function pauseActiveSession() {
    if (!session) return;
    saveActiveSession({ running: false });
    stopTimer();
    session = null;
  }

  function clearAndEndSession() {
    const key = session?.key;
    stopTimer();
    session = null;
    if (key) {
      clearSessionByKey(key);
    } else if (savedSessions.runningKey) {
      clearSessionByKey(savedSessions.runningKey);
    }
  }

  function goToQuestion(idx) {
    if (!session || idx < 0 || idx >= session.questions.length) return;
    session.index = idx;
    saveActiveSession();
    renderCurrentQuestion();
  }

  function mountSession(sessionObj) {
    stopTimer();
    session = sessionObj;

    const isExam = session.mode === "exam";
    $("#quiz-session-title").textContent = session.title;
    $("#quiz-submit-exam-btn").textContent = isExam ? "Nộp bài" : "Tổng kết";
    $("#quiz-submit-exam-btn").classList.remove("hidden");
    $("#q-check-btn").classList.toggle("hidden", isExam);

    const timerBox = $("#quiz-timer-box");
    timerBox.classList.remove("text-danger");
    if (isExam && session.hasTimer) {
      timerBox.classList.remove("hidden");
      timerBox.classList.add("flex");
      updateTimerDisplay();
      if (session.timerSecondsLeft <= 0) {
        finishExam(true);
        return;
      }
      session.timerId = setInterval(() => {
        if (!session) return;
        session.timerSecondsLeft--;
        updateTimerDisplay();
        if (session.timerSecondsLeft <= 0) {
          stopTimer();
          finishExam(true);
        }
      }, 1000);
    } else {
      timerBox.classList.add("hidden");
      timerBox.classList.remove("flex");
    }

    saveActiveSession({ running: true });
    switchView("quiz");
    renderCurrentQuestion();
  }

  function beginSession({ key = "default", mode, title, questions, durationMinutes }) {
    mountSession({
      key,
      mode,
      title,
      questions,
      index: 0,
      selections: new Map(),
      checked: new Map(),
      hasTimer: mode === "exam" && durationMinutes > 0,
      timerSecondsLeft: durationMinutes > 0 ? durationMinutes * 60 : 0,
      timerId: null,
      startTime: Date.now()
    });
  }

  function buildSessionFromSaved(saved, { subtractElapsed = false } = {}) {
    if (!saved || !Array.isArray(saved.questions) || saved.questions.length === 0) {
      return null;
    }
    const mode = saved.mode === "exam" ? "exam" : "practice";
    const rebuiltQuestions = [];
    for (const item of saved.questions) {
      const baseQ = item && typeof item.id === "string" ? questionsById.get(item.id) : null;
      if (!baseQ) continue;
      rebuiltQuestions.push(
        Array.isArray(item.optionOrder) ? applyOptionOrder(baseQ, item.optionOrder) : baseQ
      );
    }
    if (rebuiltQuestions.length === 0) {
      return null;
    }

    const validQuestionIds = new Map(rebuiltQuestions.map((q) => [q.id, q]));
    const selections = new Map();
    if (saved.selections && typeof saved.selections === "object") {
      for (const [id, arr] of Object.entries(saved.selections)) {
        const q = validQuestionIds.get(id);
        if (!q || !Array.isArray(arr)) continue;
        const clean = arr.filter((i) => Number.isInteger(i) && i >= 0 && i < q.options.length);
        if (clean.length > 0) selections.set(id, clean);
      }
    }

    const checked = new Map();
    if (mode === "practice" && saved.checked && typeof saved.checked === "object") {
      for (const [id, flag] of Object.entries(saved.checked)) {
        if (flag === true && validQuestionIds.has(id) && selections.has(id)) {
          checked.set(id, true);
        }
      }
    }

    const hasTimer = mode === "exam" && Boolean(saved.hasTimer);
    let timerSecondsLeft = Number.isFinite(saved.timerSecondsLeft) ? Math.max(0, saved.timerSecondsLeft) : 0;
    if (hasTimer && subtractElapsed) {
      const elapsedSinceSave = Math.max(0, Math.floor((Date.now() - (saved.lastSavedAt || Date.now())) / 1000));
      timerSecondsLeft = Math.max(0, timerSecondsLeft - elapsedSinceSave);
    }

    const safeIndex = Number.isInteger(saved.index)
      ? Math.min(Math.max(0, saved.index), rebuiltQuestions.length - 1)
      : 0;

    return {
      key: typeof saved.key === "string" && saved.key ? saved.key : "default",
      mode,
      title: typeof saved.title === "string" && saved.title ? saved.title : "Phiên ôn tập đang làm",
      questions: rebuiltQuestions,
      index: safeIndex,
      selections,
      checked,
      hasTimer,
      timerSecondsLeft,
      timerId: null,
      startTime: Number.isFinite(saved.startTime) ? saved.startTime : Date.now()
    };
  }

  function applyShuffleOptionsToUnanswered(sessionObj) {
    if (!sessionObj || !$("#filter-shuffle-options")?.checked) return 0;
    let shuffledCount = 0;
    sessionObj.questions = sessionObj.questions.map((q) => {
      if (
        sessionObj.checked.has(q.id) ||
        sessionObj.selections.has(q.id) ||
        Array.isArray(q.optionOrder) ||
        !Array.isArray(q.options) ||
        q.options.length <= 1
      ) {
        return q;
      }
      shuffledCount++;
      const order = shuffleArray(q.options.map((_, i) => i));
      return applyOptionOrder(q, order);
    });
    return shuffledCount;
  }

  function resumeSavedSession(key) {
    const saved = savedSessions.byKey[key];
    const built = buildSessionFromSaved(saved, { subtractElapsed: false });
    if (!built) {
      clearSessionByKey(key);
      renderDashboard();
      return;
    }
    applyShuffleOptionsToUnanswered(built);
    mountSession(built);
  }

  function startOrPromptResume(key, createFreshFn) {
    const saved = savedSessions.byKey[key];
    const built = buildSessionFromSaved(saved, { subtractElapsed: false });
    if (!built) {
      if (saved) clearSessionByKey(key);
      createFreshFn();
      return;
    }

    const total = built.questions.length;
    const answeredCount = built.selections.size;
    const willShuffleRemaining =
      Boolean($("#filter-shuffle-options")?.checked) &&
      built.questions.some(
        (q) => !built.checked.has(q.id) && !built.selections.has(q.id) && !Array.isArray(q.optionOrder) && q.options.length > 1
      );
    const shuffleNote = willShuffleRemaining
      ? " (Các câu chưa chọn sẽ được xáo đáp án.)"
      : "";

    showChoiceDialog(
      "Tiếp tục phiên đang làm?",
      `Bạn đang làm dở "${built.title}" ở câu ${built.index + 1}/${total} (${answeredCount} câu đã chọn). Bạn muốn tiếp tục từ chỗ cũ hay làm mới từ đầu?${shuffleNote}`,
      `Tiếp tục (Câu ${built.index + 1})`,
      () => {
        applyShuffleOptionsToUnanswered(built);
        mountSession(built);
      },
      "Làm mới từ đầu",
      () => {
        clearSessionByKey(key);
        createFreshFn();
      }
    );
  }

  function restoreActiveSession() {
    const runningKey = savedSessions.runningKey;
    if (!runningKey) return false;
    const built = buildSessionFromSaved(savedSessions.byKey[runningKey], { subtractElapsed: true });
    if (!built) {
      clearSessionByKey(runningKey);
      return false;
    }
    mountSession(built);
    return true;
  }

  function updateTimerDisplay() {
    if (!session) return;
    const sec = Math.max(0, session.timerSecondsLeft);
    const mm = String(Math.floor(sec / 60)).padStart(2, "0");
    const ss = String(sec % 60).padStart(2, "0");
    $("#quiz-timer-text").textContent = `${mm}:${ss}`;
    if (sec <= 60) {
      $("#quiz-timer-box").classList.add("text-danger");
    } else {
      $("#quiz-timer-box").classList.remove("text-danger");
    }
  }

  function renderCurrentQuestion() {
    if (!session || session.questions.length === 0) return;
    const q = session.questions[session.index];
    const total = session.questions.length;
    const isChecked = session.mode === "practice" && session.checked.get(q.id) === true;
    const selected = session.selections.get(q.id) || [];

    $("#quiz-session-subtitle").textContent = `Câu ${session.index + 1} / ${total} • Mã: ${q.id}`;
    const pct = Math.round(((session.index + 1) / total) * 100);
    $("#quiz-progress-bar").style.width = `${pct}%`;

    // Badges
    const diffLabel = q.difficulty === "easy" ? "Cơ bản" : q.difficulty === "medium" ? "Vận dụng" : "Nâng cao";
    const catLabel = q.category === "theory" ? "Lý thuyết" : "Bài tập";
    const isMultiple = q.type === "multiple" || q.correctAnswers.length > 1;
    const typeLabel = isMultiple
      ? `Chọn ${q.correctAnswers.length} đáp án`
      : q.options.length === 2
        ? "Đúng / Sai (2 lựa chọn)"
        : "1 đáp án";
    const srcLabel = q.source === "exam" ? "Đề thi" : "Slide";

    $("#q-badges").innerHTML = `
      <span class="px-2.5 py-1 rounded-md border stat-pill">${formatChapterLabel(q.chapter)}</span>
      <span class="px-2.5 py-1 rounded-md border stat-pill">${catLabel}</span>
      <span class="px-2.5 py-1 rounded-md border stat-pill">${diffLabel}</span>
      <span class="px-2.5 py-1 rounded-md badge-accent">${typeLabel}</span>
      <span class="px-2.5 py-1 rounded-md border stat-pill">${srcLabel}</span>
    `;

    // Bookmark
    const isBookmarked = progress.bookmarks.includes(q.id);
    const bmBtn = $("#q-bookmark-btn");
    bmBtn.setAttribute("aria-pressed", String(isBookmarked));
    $("#q-bookmark-icon").textContent = isBookmarked ? "★" : "☆";
    bmBtn.classList.toggle("text-warning", isBookmarked);

    // Question content
    const qContent = $("#q-content");
    qContent.innerHTML = formatRichText(q.question);
    renderMath(qContent);

    // Optional question image
    const imgWrap = $("#q-image-wrap");
    const imgEl = $("#q-image");
    if (q.image) {
      imgEl.src = q.image;
      imgEl.alt = `Hình minh họa câu ${q.id}`;
      imgWrap.classList.remove("hidden");
    } else {
      imgWrap.classList.add("hidden");
      imgEl.removeAttribute("src");
    }

    // Type instruction
    $("#q-type-instruction").textContent = isMultiple
      ? session.mode === "practice"
        ? `Chọn ${q.correctAnswers.length} đáp án đúng, rồi bấm "Xác nhận":`
        : `Chọn ${q.correctAnswers.length} đáp án đúng:`
      : q.options.length === 2
        ? "Chọn 1 phương án (Đúng / Sai):"
        : "Chọn một đáp án đúng nhất:";

    // Options (2-5+ flexible)
    const optWrap = $("#q-options");
    optWrap.innerHTML = "";
    const letters = ["A", "B", "C", "D", "E", "F"];
    const inputType = isMultiple ? "checkbox" : "radio";
    const correctSet = new Set(q.correctAnswers);
    const selectedSet = new Set(selected);

    q.options.forEach((optText, idx) => {
      const inputId = `opt-${q.id}-${idx}`;
      const label = document.createElement("label");
      label.setAttribute("for", inputId);

      let stateClass = "";
      if (isChecked) {
        stateClass += " option-locked";
        if (correctSet.has(idx) && selectedSet.has(idx)) {
          stateClass += " option-correct";
        } else if (!correctSet.has(idx) && selectedSet.has(idx)) {
          stateClass += " option-wrong";
        } else if (correctSet.has(idx) && !selectedSet.has(idx)) {
          stateClass += " option-missed";
        }
      } else if (selectedSet.has(idx)) {
        stateClass += " option-selected";
      }

      label.className = `option-row${stateClass}`;

      const input = document.createElement("input");
      input.type = inputType;
      input.id = inputId;
      input.name = `q-${q.id}`;
      input.value = String(idx);
      input.checked = selectedSet.has(idx);
      input.disabled = isChecked;

      input.addEventListener("change", () => {
        if (!isMultiple) {
          session.selections.set(q.id, [idx]);
        } else {
          const cur = new Set(session.selections.get(q.id) || []);
          if (input.checked) cur.add(idx);
          else cur.delete(idx);
          if (cur.size > 0) {
            session.selections.set(q.id, Array.from(cur).sort((a, b) => a - b));
          } else {
            session.selections.delete(q.id);
          }
        }
        saveActiveSession();
        updateOptionStylesOnly();
        renderNavigator();
      });

      const span = document.createElement("span");
      span.className = "flex-1 text-sm sm:text-base leading-relaxed";
      span.innerHTML = `<strong class="mr-1.5">${letters[idx] || idx + 1}.</strong> ${formatRichText(optText)}`;

      label.appendChild(input);
      label.appendChild(span);
      optWrap.appendChild(label);
    });

    renderMath(optWrap);

    // Nav buttons
    $("#q-prev-btn").disabled = session.index === 0;
    $("#q-next-btn").disabled = session.index === total - 1;

    // Check button & explanation
    const checkBtn = $("#q-check-btn");
    const expBox = $("#q-explanation-box");
    if (session.mode === "practice") {
      checkBtn.disabled = isChecked;
      checkBtn.textContent = isChecked ? "Đã xác nhận" : "Xác nhận";
      if (isChecked) {
        const isCorrect = arraysEqualAsSet(selected, q.correctAnswers);
        expBox.classList.remove("hidden", "explanation-correct", "explanation-wrong");
        expBox.classList.add(isCorrect ? "explanation-correct" : "explanation-wrong");
        const correctLabels = q.correctAnswers.map((i) => letters[i]).join(", ");
        $("#q-result-banner").innerHTML = isCorrect
          ? `<span class="text-success">✓ Chính xác! Đáp án đúng: ${correctLabels}</span>`
          : `<span class="text-danger">✕ Chưa chính xác. Đáp án đúng: ${correctLabels}</span>`;
        const expTextEl = $("#q-explanation-text");
        expTextEl.innerHTML = formatExplanation(q);
        renderMath(expTextEl);
      } else {
        expBox.classList.add("hidden");
      }
    } else {
      expBox.classList.add("hidden");
    }

    renderNavigator();
  }

  function updateOptionStylesOnly() {
    if (!session) return;
    const q = session.questions[session.index];
    const selectedSet = new Set(session.selections.get(q.id) || []);
    $$("#q-options .option-row").forEach((row, idx) => {
      row.classList.toggle("option-selected", selectedSet.has(idx));
    });
  }

  function renderNavigator() {
    if (!session) return;
    const grid = $("#q-navigator-grid");
    grid.innerHTML = "";
    let answeredCount = 0;

    session.questions.forEach((q, idx) => {
      const sel = session.selections.get(q.id) || [];
      if (sel.length > 0) answeredCount++;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = String(idx + 1);
      btn.setAttribute("aria-label", `Câu ${idx + 1}`);
      let cls = "nav-tile";
      if (idx === session.index) cls += " is-current";
      if (progress.bookmarks.includes(q.id)) cls += " is-bookmarked";

      if (session.mode === "practice" && session.checked.get(q.id)) {
        const ok = arraysEqualAsSet(sel, q.correctAnswers);
        cls += ok ? " is-correct" : " is-wrong";
      } else if (sel.length > 0) {
        cls += " is-answered";
      }

      btn.className = cls;
      btn.addEventListener("click", () => goToQuestion(idx));
      grid.appendChild(btn);
    });

    $("#nav-answered-count").textContent = `${answeredCount}/${session.questions.length} đã chọn`;
  }

  function checkCurrentPracticeQuestion() {
    if (!session || session.mode !== "practice") return;
    const q = session.questions[session.index];
    const selected = session.selections.get(q.id) || [];
    if (selected.length === 0) {
      announce("Vui lòng chọn ít nhất một đáp án trước khi kiểm tra.");
      showConfirm("Chưa chọn đáp án", "Bạn chưa chọn phương án nào cho câu hỏi này.", "Đã hiểu", null);
      return;
    }

    const isCorrect = arraysEqualAsSet(selected, q.correctAnswers);
    session.checked.set(q.id, true);

    const prev = progress.attempted[q.id];
    progress.attempted[q.id] = {
      correct: isCorrect,
      lastSelected: selected,
      attempts: (prev?.attempts || 0) + 1
    };
    saveProgress();
    saveActiveSession();

    announce(isCorrect ? "Chính xác!" : "Chưa chính xác. Hãy xem giải thích chi tiết.");
    renderCurrentQuestion();
  }

  // ---------- Exam Submission & Result ----------
  function finishExam(isAutoTimeout, { recordExamHistory = true } = {}) {
    if (!session) return;
    stopTimer();

    const isPractice = session.mode === "practice";
    const targetQuestions = isPractice
      ? session.questions.filter((q) => session.checked.get(q.id) || (session.selections.get(q.id) || []).length > 0)
      : session.questions;

    const total = targetQuestions.length;
    let correctCount = 0;
    const chapterBreakdown = {};

    const items = targetQuestions.map((q) => {
      const selected = session.selections.get(q.id) || [];
      const isCorrect = arraysEqualAsSet(selected, q.correctAnswers);
      if (isCorrect) correctCount++;

      const chKey = String(q.chapter);
      if (!chapterBreakdown[chKey]) {
        chapterBreakdown[chKey] = { total: 0, correct: 0 };
      }
      chapterBreakdown[chKey].total++;
      if (isCorrect) chapterBreakdown[chKey].correct++;

      const alreadyCheckedInPractice = isPractice && session.checked.get(q.id) === true;
      if (!alreadyCheckedInPractice) {
        const prev = progress.attempted[q.id];
        progress.attempted[q.id] = {
          correct: isCorrect,
          lastSelected: selected,
          attempts: (prev?.attempts || 0) + 1
        };
      }

      return { question: q, selected, isCorrect };
    });

    const score10 = total > 0 ? Math.round((correctCount / total) * 100) / 10 : 0;
    const elapsedSec = Math.round((Date.now() - session.startTime) / 1000);
    const resultTitle =
      isPractice && total < session.questions.length
        ? `${session.title} (${total}/${session.questions.length} câu đã làm)`
        : session.title;

    if (recordExamHistory) {
      progress.examHistory.unshift({
        date: new Date().toISOString(),
        title: resultTitle,
        total,
        correct: correctCount,
        score10,
        elapsedSec
      });
      if (progress.examHistory.length > 30) {
        progress.examHistory = progress.examHistory.slice(0, 30);
      }
    }
    saveProgress();

    lastExamResult = {
      title: resultTitle,
      isAutoTimeout,
      total,
      correctCount,
      score10,
      elapsedSec,
      chapterBreakdown,
      items
    };
    clearAndEndSession();
    renderResultView("all");
    switchView("result");
  }

  function renderResultView(filterMode) {
    if (!lastExamResult) return;
    const r = lastExamResult;
    const mins = Math.floor(r.elapsedSec / 60);
    const secs = r.elapsedSec % 60;
    $("#result-subtitle").textContent = `${r.title}${r.isAutoTimeout ? " (Hết giờ tự động nộp)" : ""} • Thời gian làm: ${mins} phút ${secs} giây`;
    $("#result-score-10").textContent = `${r.score10.toFixed(1)} / 10`;
    $("#result-correct-ratio").textContent = `${r.correctCount} / ${r.total} câu đúng`;

    const bdEl = $("#result-breakdown");
    bdEl.innerHTML = "";
    for (const meta of CHAPTER_META) {
      const stat = r.chapterBreakdown[meta.chapter];
      if (!stat) continue;
      const pct = Math.round((stat.correct / stat.total) * 100);
      const card = document.createElement("div");
      card.className = "stat-pill rounded-xl p-3.5 border";
      card.innerHTML = `
        <div class="text-xs text-muted">${formatChapterLabel(meta.chapter)}</div>
        <div class="text-lg font-bold mt-0.5">${stat.correct}/${stat.total} <span class="text-xs font-normal text-muted">(${pct}%)</span></div>
      `;
      bdEl.appendChild(card);
    }

    const correctItems = r.items.filter((it) => it.isCorrect);
    const wrongItems = r.items.filter((it) => !it.isCorrect);
    $("#result-retry-wrong-btn").disabled = wrongItems.length === 0;

    $$(".review-filter-btn").forEach((btn) => {
      const active = btn.dataset.reviewFilter === filterMode;
      btn.classList.toggle("btn-primary", active);
      btn.classList.toggle("btn-outline", !active);
    });

    const listEl = $("#result-review-list");
    listEl.innerHTML = "";
    const shown = filterMode === "wrong" ? wrongItems : filterMode === "correct" ? correctItems : r.items;
    const letters = ["A", "B", "C", "D", "E", "F"];

    if (shown.length === 0) {
      const emptyMsg =
        filterMode === "wrong"
          ? '<p class="text-sm text-success font-medium">Tuyệt vời! Bạn không có câu nào làm sai.</p>'
          : filterMode === "correct"
            ? '<p class="text-sm text-muted font-medium">Chưa có câu nào trả lời đúng trong bài làm này.</p>'
            : '<p class="text-sm text-muted font-medium">Không có câu hỏi nào để hiển thị.</p>';
      listEl.innerHTML = emptyMsg;
      return;
    }

    shown.forEach((item, idx) => {
      const q = item.question;
      const selLabels = item.selected.length > 0 ? item.selected.map((i) => letters[i]).join(", ") : "Chưa chọn";
      const corLabels = q.correctAnswers.map((i) => letters[i]).join(", ");
      const imgHtml = q.image
        ? `<div><button type="button" class="review-image-btn" data-lightbox-src="${escapeHtml(q.image)}" data-lightbox-title="Hình minh họa • ${escapeHtml(q.id)}" aria-label="Phóng to hình minh họa câu ${escapeHtml(q.id)}"><img src="${escapeHtml(q.image)}" alt="Hình minh họa câu ${escapeHtml(q.id)}" loading="lazy"></button></div>`
        : "";

      const card = document.createElement("article");
      card.className = `rounded-xl p-4 sm:p-5 border space-y-2.5 ${item.isCorrect ? "explanation-correct" : "explanation-wrong"}`;
      card.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <span>#${idx + 1} • ${q.id} (${formatChapterLabel(q.chapter)})</span>
          <span class="${item.isCorrect ? "text-success" : "text-danger"}">
            ${item.isCorrect ? "✓ Đúng" : "✕ Sai"} • Bạn chọn: ${selLabels} | Đáp án: ${corLabels}
          </span>
        </div>
        <div class="text-sm sm:text-base font-medium leading-relaxed">${formatRichText(q.question)}</div>
        ${imgHtml}
        <ul class="text-xs sm:text-sm space-y-1 pl-4 list-disc">
          ${q.options
            .map((opt, oi) => {
              const isCor = q.correctAnswers.includes(oi);
              const isSel = item.selected.includes(oi);
              let tag = "";
              if (isCor && isSel) tag = ' <strong class="text-success">[Bạn chọn đúng]</strong>';
              else if (isCor) tag = ' <strong class="text-success">[Đáp án đúng]</strong>';
              else if (isSel) tag = ' <strong class="text-danger">[Bạn đã chọn]</strong>';
              return `<li><strong>${letters[oi] || oi + 1}.</strong> ${formatRichText(opt)}${tag}</li>`;
            })
            .join("")}
        </ul>
        <div class="pt-2 border-t text-xs sm:text-sm leading-relaxed">
          <strong>Giải thích:</strong> ${formatExplanation(q)}
        </div>
      `;
      listEl.appendChild(card);
    });

    listEl.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(btn.dataset.lightboxSrc, btn.dataset.lightboxTitle);
      });
    });

    renderMath(listEl);
  }

  // ---------- Stats View ----------
  function renderStats() {
    const wrap = $("#stats-chapter-table-wrap");
    let rowsHtml = "";
    for (const meta of CHAPTER_META) {
      const qs = allQuestions.filter((q) => String(q.chapter) === meta.chapter);
      const total = qs.length;
      const done = qs.filter((q) => progress.attempted[q.id]).length;
      const correct = qs.filter((q) => progress.attempted[q.id]?.correct).length;
      const acc = done > 0 ? Math.round((correct / done) * 100) : 0;
      rowsHtml += `
        <tr>
          <td class="font-medium">${escapeHtml(meta.title)}</td>
          <td>${total}</td>
          <td>${done}</td>
          <td>${correct}</td>
          <td>${acc}%</td>
        </tr>
      `;
    }
    wrap.innerHTML = `
      <table class="quiz-table" style="display: table;">
        <caption>Thống kê tiến độ ôn tập theo chương</caption>
        <thead>
          <tr>
            <th scope="col">Chương</th>
            <th scope="col">Tổng số câu</th>
            <th scope="col">Đã làm</th>
            <th scope="col">Đang đúng</th>
            <th scope="col">Tỷ lệ đúng</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    `;

    const histEl = $("#stats-history-list");
    if (progress.examHistory.length === 0) {
      histEl.innerHTML = `<p class="text-sm text-muted">Chưa có lịch sử bài thi thử nào.</p>`;
      return;
    }

    histEl.innerHTML = progress.examHistory
      .map((h) => {
        const d = new Date(h.date);
        const dateStr = isNaN(d.getTime()) ? h.date : d.toLocaleString("vi-VN");
        return `
          <div class="stat-pill rounded-xl p-3.5 border flex flex-wrap items-center justify-between gap-2 text-sm">
            <div>
              <div class="font-semibold">${escapeHtml(h.title)}</div>
              <div class="text-xs text-muted">${escapeHtml(dateStr)}</div>
            </div>
            <div class="text-right">
              <div class="font-bold text-accent">${Number(h.score10).toFixed(1)} / 10</div>
              <div class="text-xs text-muted">${h.correct}/${h.total} đúng</div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // ---------- Event Wiring ----------
  function confirmLeaveActiveSession(title, message, okLabel, onLeave) {
    if (session && session.mode === "exam") {
      showChoiceDialog(
        title,
        message,
        okLabel,
        () => {
          pauseActiveSession();
          onLeave();
        },
        "Hủy bài thi",
        () => {
          clearAndEndSession();
          onLeave();
        }
      );
    } else {
      pauseActiveSession();
      onLeave();
    }
  }

  function bindEvents() {
    $("#theme-toggle-btn").addEventListener("click", toggleColorScheme);

    $("#brand-home-btn").addEventListener("click", () => {
      confirmLeaveActiveSession(
        "Tạm dừng hay hủy bài thi?",
        "Bạn đang trong bài thi thử. Bạn có thể tạm dừng để làm tiếp từ Tổng quan sau, hoặc hủy bỏ bài thi này.",
        "Tạm dừng & Thoát",
        () => switchView("dashboard")
      );
    });

    $$(".nav-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.nav;
        confirmLeaveActiveSession(
          "Tạm dừng hay hủy bài thi?",
          "Bạn đang trong bài thi thử. Bạn có thể tạm dừng để làm tiếp từ Tổng quan sau, hoặc hủy bỏ bài thi này.",
          "Tạm dừng & Chuyển",
          () => switchView(target)
        );
      });
    });

    $("#quick-practice-all-btn").addEventListener("click", () => {
      startFilteredPractice(null, false);
    });

    $("#quick-exam-btn").addEventListener("click", () => {
      startOrPromptResume("exam:quick", () => {
        const picked = shuffleArray(allQuestions).slice(0, Math.min(40, allQuestions.length));
        beginSession({ key: "exam:quick", mode: "exam", title: "Thi thử 40 câu (Chuẩn)", questions: picked, durationMinutes: 45 });
      });
    });

    $("#quick-custom-setup-btn")?.addEventListener("click", () => {
      switchView("exam-setup");
    });

    $("#quick-mistakes-btn").addEventListener("click", () => {
      startOrPromptResume("practice:mistakes", () => {
        const list = allQuestions.filter((q) => progress.attempted[q.id] && !progress.attempted[q.id].correct);
        if (list.length > 0) {
          beginSession({ key: "practice:mistakes", mode: "practice", title: "Ôn lại các câu làm sai", questions: shuffleArray(list), durationMinutes: 0 });
        }
      });
    });

    $("#quick-bookmarks-btn").addEventListener("click", () => {
      startOrPromptResume("practice:bookmarks", () => {
        const bmSet = new Set(progress.bookmarks);
        const list = allQuestions.filter((q) => bmSet.has(q.id));
        if (list.length > 0) {
          beginSession({ key: "practice:bookmarks", mode: "practice", title: "Câu hỏi đã đánh dấu", questions: list, durationMinutes: 0 });
        }
      });
    });

    $("#exam-setup-back-btn").addEventListener("click", () => switchView("dashboard"));

    // Setup view controls
    $$("[data-count-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setupState.countPreset = btn.dataset.countPreset;
        $$("[data-count-preset]").forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        updateSetupSummary();
      });
    });

    $$('input[name="setup-session-mode"]').forEach((radio) => {
      radio.addEventListener("change", updateSetupSummary);
    });

    $$('input[name="setup-order-mode"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        const shuffleQ = $("#setup-shuffle-questions");
        if (shuffleQ) {
          shuffleQ.checked = radio.value === "random";
        }
        updateSetupSummary();
      });
    });

    $$('input[name="exam-chapters"]').forEach((cb) => {
      cb.addEventListener("change", updateSetupSummary);
    });

    $("#setup-ch-select-all")?.addEventListener("click", () => {
      $$('input[name="exam-chapters"]').forEach((cb) => {
        cb.checked = true;
      });
      updateSetupSummary();
    });

    $("#setup-ch-clear-all")?.addEventListener("click", () => {
      $$('input[name="exam-chapters"]').forEach((cb) => {
        cb.checked = false;
      });
      updateSetupSummary();
    });

    $("#setup-filter-category")?.addEventListener("change", updateSetupSummary);
    $("#setup-filter-difficulty")?.addEventListener("change", updateSetupSummary);

    $("#exam-setup-form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (setupState.countPreset === "by-chapter") {
        const checked = $$('input[name="exam-chapters"]:checked');
        if (checked.length === 0) {
          showConfirm("Thiếu phạm vi", "Vui lòng chọn ít nhất một chương để tạo đề.", "Đóng", null);
          return;
        }
      }

      const questions = buildSetupQuestions();
      if (questions.length === 0) {
        showConfirm("Không tìm thấy câu hỏi", "Không có câu hỏi nào khớp với bộ lọc hiện tại.", "Đóng", null);
        return;
      }

      const sessionMode = document.querySelector('input[name="setup-session-mode"]:checked')?.value || "practice";
      const orderMode = document.querySelector('input[name="setup-order-mode"]:checked')?.value || "sequential";
      const duration = sessionMode === "exam" ? Number($("#exam-duration").value) : 0;

      let scopeLabel = `${questions.length} câu`;
      if (setupState.countPreset === "by-chapter") {
        const chs = $$('input[name="exam-chapters"]:checked').map((cb) => cb.value.toUpperCase());
        scopeLabel = `Ch. ${chs.join("+")} (${questions.length} câu)`;
      }
      const modePrefix = sessionMode === "exam" ? "Thi thử" : "Luyện tập";
      const orderSuffix = orderMode === "random" ? "Ngẫu nhiên" : "Theo thứ tự";

      beginSession({
        key: `setup:${sessionMode}`,
        mode: sessionMode,
        title: `${modePrefix} • ${scopeLabel} • ${orderSuffix}`,
        questions,
        durationMinutes: duration
      });
    });

    $("#quiz-exit-btn").addEventListener("click", () => {
      confirmLeaveActiveSession(
        "Tạm dừng hay hủy bài thi?",
        "Bài thi hiện tại chưa được nộp. Bạn có thể tạm dừng để làm tiếp từ Tổng quan sau, hoặc hủy bỏ bài thi này.",
        "Tạm dừng & Thoát",
        () => switchView("dashboard")
      );
    });

    $("#quiz-submit-exam-btn").addEventListener("click", () => {
      if (!session) return;
      const isExam = session.mode === "exam";
      if (!isExam) {
        const practicedCount = session.questions.filter(
          (q) => session.checked.get(q.id) || (session.selections.get(q.id) || []).length > 0
        ).length;
        if (practicedCount === 0) {
          showConfirm("Chưa có câu nào để tổng kết", "Hãy chọn đáp án cho ít nhất một câu trước khi xem tổng kết.", "Đóng", null);
          return;
        }
      }
      const unanswered = session.questions.filter((q) => (session.selections.get(q.id) || []).length === 0).length;
      const title = isExam ? "Nộp bài thi" : "Tổng kết phiên luyện tập";
      const okLabel = isExam ? "Nộp bài" : "Xem tổng kết";
      const msg =
        unanswered > 0
          ? isExam
            ? `Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn có chắc muốn nộp bài ngay bây giờ?`
            : `Bạn còn ${unanswered} câu chưa chọn đáp án. Tổng kết sẽ chỉ chấm các câu bạn đã làm và giữ nguyên trạng thái "Chưa làm" cho các câu còn lại.`
          : `Bạn đã trả lời tất cả các câu hỏi. Xác nhận ${isExam ? "nộp bài" : "kết thúc phiên"} để xem Review chi tiết?`;
      showConfirm(title, msg, okLabel, () => finishExam(false, { recordExamHistory: isExam }));
    });

    $("#q-image-trigger")?.addEventListener("click", () => {
      if (!session) return;
      const q = session.questions[session.index];
      if (q?.image) {
        openLightbox(q.image, `Hình minh họa • ${q.id} (${formatChapterLabel(q.chapter)})`);
      }
    });

    $("#q-prev-btn").addEventListener("click", () => {
      if (session && session.index > 0) goToQuestion(session.index - 1);
    });

    $("#q-next-btn").addEventListener("click", () => {
      if (session && session.index < session.questions.length - 1) goToQuestion(session.index + 1);
    });

    $("#q-check-btn").addEventListener("click", checkCurrentPracticeQuestion);

    $("#q-bookmark-btn").addEventListener("click", () => {
      if (!session) return;
      const q = session.questions[session.index];
      const idx = progress.bookmarks.indexOf(q.id);
      if (idx >= 0) {
        progress.bookmarks.splice(idx, 1);
      } else {
        progress.bookmarks.push(q.id);
      }
      saveProgress();
      renderCurrentQuestion();
    });

    $("#result-home-btn").addEventListener("click", () => switchView("dashboard"));

    $("#result-retry-wrong-btn").addEventListener("click", () => {
      if (!lastExamResult) return;
      const wrongQs = lastExamResult.items.filter((it) => !it.isCorrect).map((it) => it.question);
      if (wrongQs.length > 0) {
        beginSession({ key: "practice:retry", mode: "practice", title: "Làm lại các câu sai", questions: wrongQs, durationMinutes: 0 });
      }
    });

    $$(".review-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => renderResultView(btn.dataset.reviewFilter));
    });

    $("#reset-progress-btn").addEventListener("click", () => {
      showConfirm(
        "Xóa toàn bộ tiến độ?",
        "Hành động này sẽ xóa toàn bộ lịch sử làm bài, các phiên đang làm dở, số câu đã trả lời và danh sách đánh dấu khỏi trình duyệt.",
        "Xóa tất cả",
        () => {
          progress = defaultProgress();
          saveProgress();
          stopTimer();
          session = null;
          clearAllSavedSessions();
          renderStats();
          renderDashboard();
          announce("Đã xóa toàn bộ tiến độ ôn tập.");
        }
      );
    });

    // Keyboard shortcuts inside quiz: 1-5 select option, Enter confirm/next, Left/Right navigate
    document.addEventListener("keydown", (e) => {
      if (currentView !== "quiz" || !session || confirmDialog?.open || lightboxDialog?.open) return;
      const tag = document.activeElement?.tagName;
      if (tag === "SELECT" || tag === "TEXTAREA") return;

      const q = session.questions[session.index];
      const isChecked = session.mode === "practice" && session.checked.get(q.id) === true;

      if (e.key >= "1" && e.key <= "5" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const optIdx = Number(e.key) - 1;
        if (!isChecked && optIdx >= 0 && optIdx < q.options.length) {
          e.preventDefault();
          const inputEl = $(`#opt-${q.id}-${optIdx}`);
          if (inputEl) {
            const isMultiple = q.type === "multiple" || q.correctAnswers.length > 1;
            inputEl.checked = isMultiple ? !inputEl.checked : true;
            inputEl.dispatchEvent(new Event("change", { bubbles: true }));
          }
        }
        return;
      }

      if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (tag === "BUTTON" || tag === "A") return;
        e.preventDefault();
        if (session.mode === "practice") {
          if (!isChecked) {
            checkCurrentPracticeQuestion();
          } else if (session.index < session.questions.length - 1) {
            goToQuestion(session.index + 1);
          }
        } else if (session.index < session.questions.length - 1) {
          goToQuestion(session.index + 1);
        }
        return;
      }

      if (e.key === "ArrowLeft" && session.index > 0) {
        goToQuestion(session.index - 1);
      } else if (e.key === "ArrowRight" && session.index < session.questions.length - 1) {
        goToQuestion(session.index + 1);
      }
    });

    window.addEventListener("pagehide", () => {
      if (session) saveActiveSession();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden" && session) {
        saveActiveSession();
      }
    });
  }

  // ---------- Bootstrap ----------
  document.addEventListener("DOMContentLoaded", () => {
    initQuestionBank();
    bindEvents();
    if (!restoreActiveSession()) {
      switchView("dashboard");
    }
  });

  window.addEventListener("load", () => {
    if (currentView === "quiz") {
      renderMath($("#q-content"));
      renderMath($("#q-options"));
      renderMath($("#q-explanation-text"));
    } else if (currentView === "result") {
      renderMath($("#result-review-list"));
    }
  });
})();

