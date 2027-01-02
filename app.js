// Controlador principal de EsSalud Master
(function () {
  const Storage = window.EsSaludStorage;
  const Exports = window.EsSaludExports;
  const AREAS = window.ESSALUD_AREAS || [];
  const LETTERS = Exports.LETTERS;
  const SECONDS_PER_QUESTION = 108; // 1.8 min = 108 s (100 preguntas en 180 min)

  let state = Storage.loadState();
  let currentModule = "dashboard";
  let chartMetric = "accuracy";

  // Estado de sesión activa de quiz/simulacro
  let quiz = null;
  let timerInterval = null;

  const MODULE_META = {
    dashboard: {
      title: "Dashboard de Progreso",
      subtitle: "Meta: 100 preguntas en 3 horas (1.8 min/pregunta)"
    },
    checklist: {
      title: "Checklist de Temas Rentables",
      subtitle: "Control de dominio y perlas clave según guías MINSA / EsSalud"
    },
    quiz: {
      title: "Modo Simulacro y Banqueo Inverso",
      subtitle: "Casos clínicos de alta rentabilidad (5 alternativas A–E)"
    },
    errors: {
      title: "Cuaderno de Errores y Repetición Espaciada",
      subtitle: "2 aciertos consecutivos para marcar una pregunta como Superada"
    },
    atlas: {
      title: "Esquemas, Cuadros, Resúmenes y Nemotecnias",
      subtitle: "Atlas de repaso rápido basado en guías MINSA / EsSalud"
    },
    exports: {
      title: "Exportación Directa a Anki y Obsidian",
      subtitle: "Genera tarjetas CSV limpias y apuntes Markdown listos para pegar"
    }
  };

  // Estado de exploración del banco y atlas
  let browsePage = 1;
  const BROWSE_PAGE_SIZE = 15;
  let pendingAssignKeyIdx = null;

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDuration(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const hrs = Math.floor(s / 3600);
    const min = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (hrs > 0) {
      return `${hrs}:${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
    }
    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  }

  function showToast(msg, type) {
    const container = $("toastContainer");
    const el = document.createElement("div");
    el.className = `toast ${type || "info"}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s";
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function persist() {
    Storage.saveState(state);
    updateNavBadges();
  }

  function populateAreaSelect(selectEl, includeAllLabel) {
    if (!selectEl) return;
    const prev = selectEl.value;
    selectEl.innerHTML = "";
    if (includeAllLabel) {
      const optAll = document.createElement("option");
      optAll.value = "ALL";
      optAll.textContent = includeAllLabel;
      selectEl.appendChild(optAll);
    }
    AREAS.forEach((area) => {
      const opt = document.createElement("option");
      opt.value = area;
      opt.textContent = area;
      selectEl.appendChild(opt);
    });
    if (prev && [...selectEl.options].some((o) => o.value === prev)) {
      selectEl.value = prev;
    }
  }

  // ==================== TEMA CLARO / OSCURO ====================
  function applyTheme() {
    const dark = state.theme === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    const label = $("themeLabelSidebar");
    if (label) label.textContent = dark ? "Modo claro" : "Modo oscuro";
    const sunPath = `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>`;
    const moonPath = `<path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/>`;
    const iconHtml = dark ? sunPath : moonPath;
    if ($("themeIconSidebar")) $("themeIconSidebar").innerHTML = iconHtml;
    if ($("themeIconTop")) $("themeIconTop").innerHTML = iconHtml;
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    persist();
  }

  // ==================== NAVEGACIÓN ====================
  function closeSidebar() {
    $("sidebar").classList.remove("open");
    $("sidebarBackdrop").classList.remove("open");
  }

  function switchModule(mod) {
    if (!MODULE_META[mod]) return;
    currentModule = mod;
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.module === mod);
    });
    document.querySelectorAll(".module").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `module-${mod}`);
    });
    $("pageTitle").textContent = MODULE_META[mod].title;
    $("pageSubtitle").textContent = MODULE_META[mod].subtitle;
    closeSidebar();

    if (mod === "dashboard") renderDashboard();
    if (mod === "checklist") renderChecklist();
    if (mod === "quiz") {
      if (!quiz) renderQuizSetup();
    }
    if (mod === "errors") renderErrors();
    if (mod === "atlas") renderAtlas();
    if (mod === "exports") renderExportsHub();
  }

  function updateNavBadges() {
    const domCount = state.topics.filter((t) => t.status === "dominado").length;
    $("navTopicsBadge").textContent = `${domCount}/${state.topics.length}`;
    $("navBankBadge").textContent = String(Storage.getAllQuestions(state).length);
    const pendingErr = Object.values(state.errors).filter((e) => e.status !== "mastered").length;
    $("navErrorsBadge").textContent = String(pendingErr);

    const activeStreak = Storage.getActiveStreak(state);
    $("topbarStreak").textContent = `${activeStreak} ${activeStreak === 1 ? "día" : "días"}`;
  }

  // ==================== MODALES ====================
  function openModal(id) {
    $(id).classList.remove("hidden");
  }

  function closeModal(id) {
    $(id).classList.add("hidden");
  }

  // ==================== MÓDULO 1: DASHBOARD ====================
  function getTopicStatsByArea() {
    const map = {};
    AREAS.forEach((a) => (map[a] = { total: 0, dominado: 0, en_repaso: 0 }));
    state.topics.forEach((t) => {
      if (!map[t.area]) map[t.area] = { total: 0, dominado: 0, en_repaso: 0 };
      map[t.area].total += 1;
      if (t.status === "dominado") map[t.area].dominado += 1;
      if (t.status === "en_repaso") map[t.area].en_repaso += 1;
    });
    return map;
  }

  function renderDashboard() {
    const totalTopics = state.topics.length || 1;
    const domCount = state.topics.filter((t) => t.status === "dominado").length;
    const revCount = state.topics.filter((t) => t.status === "en_repaso").length;
    const domPct = Math.round((domCount / totalTopics) * 100);
    const revPct = Math.round((revCount / totalTopics) * 100);

    $("dashOverallPct").textContent = `${domPct}%`;
    $("dashOverallDesc").textContent = `${domCount} de ${state.topics.length} temas dominados · ${revCount} en repaso`;
    $("dashRingLabel").textContent = `${domPct}%`;
    const circumference = 251.33;
    $("dashRingFill").style.strokeDashoffset = String(circumference - (circumference * domPct) / 100);
    $("dashDominatedBar").style.width = `${domPct}%`;
    $("dashReviewBar").style.width = `${Math.min(100 - domPct, revPct)}%`;
    $("dashProgressBarWrap").setAttribute("aria-valuenow", String(domPct));

    // Countdown
    if (state.examDate) {
      const days = Storage.diffDays(Storage.todayISO(), state.examDate);
      if (days > 0) {
        $("countdownDays").textContent = String(days);
        $("countdownUnit").textContent = days === 1 ? "día restante" : "días restantes";
      } else if (days === 0) {
        $("countdownDays").textContent = "¡Hoy!";
        $("countdownUnit").textContent = "día del examen";
      } else {
        $("countdownDays").textContent = `+${Math.abs(days)}`;
        $("countdownUnit").textContent = "días transcurridos";
      }
      $("examDateLabel").textContent = `Fecha configurada: ${state.examDate}`;
      $("examDateInput").value = state.examDate;
    } else {
      $("countdownDays").textContent = "--";
      $("countdownUnit").textContent = "sin fecha";
      $("examDateLabel").textContent = "Fecha del examen: sin configurar";
    }

    // KPIs
    const allQuestions = Storage.getAllQuestions(state);
    const totalAns = state.stats.totalAnswered;
    const totalOk = state.stats.totalCorrect;
    const totalWrong = totalAns - totalOk;
    const accPct = totalAns > 0 ? Math.round((totalOk / totalAns) * 100) : 0;

    $("kpiSolved").textContent = String(totalAns);
    $("kpiSolvedSub").textContent = `Banco total: ${allQuestions.length} preguntas`;
    $("kpiAccuracy").textContent = `${accPct}%`;
    $("kpiAccuracySub").textContent = `${totalOk} correctas · ${totalWrong} incorrectas`;

    const activeStreak = Storage.getActiveStreak(state);
    $("kpiStreak").textContent = `${activeStreak} ${activeStreak === 1 ? "día" : "días"}`;
    $("kpiStreakSub").textContent = `Mejor racha: ${state.streak.best} ${state.streak.best === 1 ? "día" : "días"}`;

    const errorRecords = Object.values(state.errors);
    const pendingErrors = errorRecords.filter((e) => e.status !== "mastered").length;
    const masteredErrors = errorRecords.filter((e) => e.status === "mastered").length;
    $("kpiPendingErrors").textContent = String(pendingErrors);
    $("kpiErrorsSub").textContent = `${masteredErrors} superados (2 aciertos seguidos)`;

    renderAreaChart();
    renderRecentSessions();
    updateNavBadges();
  }

  function renderAreaChart() {
    const container = $("areaChartContainer");
    const topicStats = getTopicStatsByArea();
    const rows = AREAS.map((area) => {
      const qStat = state.stats.byArea[area] || { answered: 0, correct: 0 };
      const tStat = topicStats[area] || { total: 0, dominado: 0, en_repaso: 0 };
      const qPct = qStat.answered > 0 ? Math.round((qStat.correct / qStat.answered) * 100) : 0;
      const tPct = tStat.total > 0 ? Math.round((tStat.dominado / tStat.total) * 100) : 0;
      const val = chartMetric === "accuracy" ? qPct : tPct;
      const color =
        chartMetric === "accuracy"
          ? qStat.answered === 0
            ? "var(--border-strong)"
            : val >= 75
              ? "var(--green)"
              : val >= 50
                ? "var(--amber)"
                : "var(--red)"
          : val >= 70
            ? "var(--green)"
            : val >= 35
              ? "var(--amber)"
              : "var(--primary)";
      const detail =
        chartMetric === "accuracy"
          ? qStat.answered > 0
            ? `${qStat.correct}/${qStat.answered} preguntas correctas`
            : "Sin preguntas resueltas aún"
          : `${tStat.dominado}/${tStat.total} dominados · ${tStat.en_repaso} en repaso`;

      return { area, val, color, detail, qAnswered: qStat.answered, qPct, tPct };
    });

    container.innerHTML = rows
      .map(
        (r) => `
      <div class="chart-row">
        <div class="chart-label" title="${escapeHtml(r.area)}">${escapeHtml(r.area)}</div>
        <div class="chart-bar-bg">
          <div class="chart-bar-fill" style="width:${r.qAnswered === 0 && chartMetric === "accuracy" ? 0 : r.val}%;background:${r.color};"></div>
        </div>
        <div class="chart-val">${chartMetric === "accuracy" && r.qAnswered === 0 ? "—" : `${r.val}%`}</div>
        <div class="chart-detail">${escapeHtml(r.detail)}</div>
      </div>`
      )
      .join("");

    // Detectar punto débil
    const attempted = rows.filter((r) => r.qAnswered > 0);
    if (attempted.length > 0) {
      attempted.sort((a, b) => a.qPct - b.qPct);
      const worst = attempted[0];
      $("weakestAreaText").textContent = `${worst.area} tiene el menor acierto actual (${worst.qPct}%). Prioriza repasar sus perlas clave y responder su banco de preguntas.`;
    } else {
      const lowestMastery = [...rows].sort((a, b) => a.tPct - b.tPct)[0];
      $("weakestAreaText").textContent = `Aún no resuelves preguntas. Comienza con un simulacro rápido o avanza temas en ${lowestMastery ? lowestMastery.area : "tu área prioritaria"}.`;
    }
  }

  function renderRecentSessions() {
    const container = $("recentSessionsContainer");
    if (!state.sessions || state.sessions.length === 0) {
      container.innerHTML = `<div class="muted small">Aún no has completado sesiones de simulacro o estudio. Cuando termines una sesión aparecerá aquí.</div>`;
      return;
    }
    const rowsHtml = state.sessions
      .slice(0, 8)
      .map((s) => {
        const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
        const badgeClass = pct >= 75 ? "badge-green" : pct >= 50 ? "badge-amber" : "badge-red";
        return `
        <tr>
          <td>${escapeHtml(s.date)}</td>
          <td><span class="badge ${s.mode === "exam" ? "badge-teal" : "badge-soft"}">${s.mode === "exam" ? "Simulacro" : "Estudio"}</span></td>
          <td>${s.correct} / ${s.total}</td>
          <td><span class="badge ${badgeClass}">${pct}%</span></td>
          <td>${formatDuration(s.durationSec)}</td>
          <td>${Math.round(s.avgSec)} s/preg</td>
        </tr>`;
      })
      .join("");
    container.innerHTML = `
      <div class="table-wrap">
        <table class="simple-table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Modalidad</th>
              <th>Puntaje</th>
              <th>Acierto</th>
              <th>Tiempo</th>
              <th>Promedio</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>`;
  }

  // ==================== MÓDULO 2: CHECKLIST DE TEMAS ====================
  function renderChecklist() {
    const search = ($("topicSearchInput").value || "").trim().toLowerCase();
    const areaFilter = $("topicAreaFilter").value || "ALL";
    const statusFilter = $("topicStatusFilter").value || "ALL";

    // Chips resumen por área
    const chipsContainer = $("topicsSummaryChips");
    const chipHtml = [
      `<button class="area-chip ${areaFilter === "ALL" ? "active" : ""}" type="button" data-area="ALL">Todas (${state.topics.length})</button>`
    ];
    AREAS.forEach((area) => {
      const list = state.topics.filter((t) => t.area === area);
      const dom = list.filter((t) => t.status === "dominado").length;
      chipHtml.push(
        `<button class="area-chip ${areaFilter === area ? "active" : ""}" type="button" data-area="${escapeHtml(area)}">${escapeHtml(area)} (${dom}/${list.length})</button>`
      );
    });
    chipsContainer.innerHTML = chipHtml.join("");

    const filtered = state.topics.filter((t) => {
      if (areaFilter !== "ALL" && t.area !== areaFilter) return false;
      if (statusFilter !== "ALL" && t.status !== statusFilter) return false;
      if (search) {
        const hay = `${t.title} ${t.area} ${t.pearl || ""} ${t.priority || ""}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    $("topicCountLabel").textContent = `Mostrando ${filtered.length} de ${state.topics.length} temas`;

    const container = $("topicsListContainer");
    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <h3>Sin temas coincidentes</h3>
          <p class="small">Prueba limpiando el buscador o cambiando los filtros de área/estado.</p>
        </div>`;
      return;
    }

    container.innerHTML = filtered
      .map((t) => {
        const prioBadge =
          t.priority === "Muy alta"
            ? "badge-red"
            : t.priority === "Alta"
              ? "badge-amber"
              : "badge-soft";
        return `
        <article class="topic-card" data-status="${escapeHtml(t.status)}" data-topic-id="${escapeHtml(t.id)}">
          <div class="topic-head">
            <div>
              <div class="question-tags">
                <span class="badge badge-teal">${escapeHtml(t.area)}</span>
                <span class="badge ${prioBadge}">${escapeHtml(t.priority || "Alta")}</span>
              </div>
              <h3 class="topic-title">${escapeHtml(t.title)}</h3>
            </div>
            <select class="select topic-status-select" data-action="status" data-id="${escapeHtml(t.id)}" aria-label="Estado de ${escapeHtml(t.title)}">
              <option value="sin_iniciar" ${t.status === "sin_iniciar" ? "selected" : ""}>Sin iniciar</option>
              <option value="en_repaso" ${t.status === "en_repaso" ? "selected" : ""}>En repaso</option>
              <option value="dominado" ${t.status === "dominado" ? "selected" : ""}>Dominado</option>
            </select>
          </div>
          <div class="field">
            <label class="label" style="font-size:0.75rem;color:var(--text-muted);">Perla clave (editable, se guarda automáticamente)</label>
            <textarea class="textarea topic-pearl" data-action="pearl" data-id="${escapeHtml(t.id)}" rows="3" placeholder="Anota el criterio diagnóstico, esquema de primera línea o trampa típica de examen...">${escapeHtml(t.pearl || "")}</textarea>
          </div>
          <div class="topic-foot">
            <span data-role="lastReview">${t.lastReview ? `Último repaso: ${escapeHtml(t.lastReview)}` : "Aún sin repasar"}</span>
            <div class="btn-row">
              <button class="btn-link" type="button" data-action="copy-md" data-id="${escapeHtml(t.id)}">Copiar Markdown</button>
              ${t.custom ? `<button class="btn-link" style="color:var(--red);" type="button" data-action="delete-topic" data-id="${escapeHtml(t.id)}">Eliminar</button>` : ""}
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  // ==================== MÓDULO 3: SIMULACRO Y BANQUEO ====================
  function hasKey(q) {
    return typeof q.correct === "number" && q.correct >= 0 && q.correct < q.options.length;
  }

  function populateSubtopicSelect() {
    const sel = $("quizSubtopicSelect");
    if (!sel) return;
    const area = $("quizAreaSelect").value || "ALL";
    const all = Storage.getAllQuestions(state);
    const topicsSet = new Set();
    all.forEach((q) => {
      if (area === "ALL" || q.area === area) {
        if (q.topic) topicsSet.add(q.topic);
      }
    });
    const prev = sel.value;
    sel.innerHTML = `<option value="ALL">Todas las subespecialidades</option>`;
    [...topicsSet].sort((a, b) => a.localeCompare(b, "es")).forEach((tp) => {
      const opt = document.createElement("option");
      opt.value = tp;
      opt.textContent = tp;
      sel.appendChild(opt);
    });
    if (prev && [...sel.options].some((o) => o.value === prev)) {
      sel.value = prev;
    }
  }

  function getFilteredQuestionsForQuiz() {
    const all = Storage.getAllQuestions(state);
    const area = $("quizAreaSelect").value || "ALL";
    const subtopic = ($("quizSubtopicSelect") && $("quizSubtopicSelect").value) || "ALL";
    const filter = $("quizFilterSelect").value || "all";

    return all.filter((q) => {
      if (area !== "ALL" && q.area !== area) return false;
      if (subtopic !== "ALL" && q.topic !== subtopic) return false;
      if (filter === "verified") return hasKey(q);
      if (filter === "qxmedic") return Boolean(q.qxmedic);
      if (filter === "pending_key") return !hasKey(q);
      if (filter === "difficult") return Boolean(state.errors[q.id]?.difficult);
      if (filter === "pending_errors") return state.errors[q.id]?.status === "pending";
      if (filter === "unanswered") return !state.stats.answeredIds.includes(q.id);
      return true;
    });
  }

  function renderQuizSetup() {
    stopTimer();
    $("quizSetupView").classList.remove("hidden");
    $("quizActiveView").classList.add("hidden");
    $("quizReportView").classList.add("hidden");

    populateSubtopicSelect();
    const available = getFilteredQuestionsForQuiz();
    const countSel = $("quizCountSelect").value;
    const requested = countSel === "ALL" ? available.length : Math.min(Number(countSel), available.length);
    const estMin = (requested * 1.8).toFixed(1).replace(/\.0$/, "");
    $("quizAvailableInfo").textContent =
      available.length > 0
        ? `${available.length} preguntas disponibles · sesión de ${requested} preguntas (${estMin} min en Simulacro).`
        : "No hay preguntas que coincidan con este filtro.";
    $("startQuizBtn").disabled = available.length === 0;

    // Resumen del banco por área
    const all = Storage.getAllQuestions(state);
    const verifiedCount = all.filter((q) => hasKey(q)).length;
    const grid = $("bankBreakdownGrid");
    grid.innerHTML = [
      `<div class="bank-tile"><span>Total banco</span><strong>${all.length}</strong></div>`,
      `<div class="bank-tile"><span>Con clave lista</span><strong>${verifiedCount}</strong></div>`,
      ...AREAS.map((area) => {
        const count = all.filter((q) => q.area === area).length;
        return `
          <div class="bank-tile">
            <span>${escapeHtml(area)}</span>
            <strong>${count}</strong>
          </div>`;
      })
    ].join("");

    if (!$("quizBrowseTab").classList.contains("hidden")) {
      renderBrowseBank();
    }
  }

  function renderBrowseBank() {
    const search = ($("browseSearchInput").value || "").trim().toLowerCase();
    const areaFilter = $("browseAreaFilter").value || "ALL";
    const keyFilter = $("browseKeyFilter").value || "ALL";

    const filtered = Storage.getAllQuestions(state).filter((q) => {
      if (areaFilter !== "ALL" && q.area !== areaFilter) return false;
      if (keyFilter === "with_key" && !hasKey(q)) return false;
      if (keyFilter === "no_key" && hasKey(q)) return false;
      if (keyFilter === "qxmedic" && !q.qxmedic) return false;
      if (search) {
        const hay = `${q.question} ${q.topic} ${q.area} ${q.source || ""} ${q.year || ""} ${q.options.join(" ")}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / BROWSE_PAGE_SIZE));
    if (browsePage > totalPages) browsePage = totalPages;
    if (browsePage < 1) browsePage = 1;
    const start = (browsePage - 1) * BROWSE_PAGE_SIZE;
    const slice = filtered.slice(start, start + BROWSE_PAGE_SIZE);

    $("browseCountLabel").textContent = `${filtered.length} preguntas encontradas`;
    $("browsePageLabel").textContent = `Pág. ${browsePage} / ${totalPages}`;
    $("browsePrevPageBtn").disabled = browsePage <= 1;
    $("browseNextPageBtn").disabled = browsePage >= totalPages;

    const container = $("browseListContainer");
    if (slice.length === 0) {
      container.innerHTML = `<div class="empty-state"><h3>Sin resultados</h3><p class="small">Prueba con otra palabra clave o filtro.</p></div>`;
      return;
    }

    container.innerHTML = slice
      .map((q) => {
        const okKey = hasKey(q);
        const isDiff = Boolean(state.errors[q.id]?.difficult);
        const optsHtml = q.options
          .map((opt, idx) => `<li class="${okKey && idx === q.correct ? "is-key" : ""}">${LETTERS[idx]}. ${escapeHtml(opt)}</li>`)
          .join("");
        return `
        <article class="browse-card">
          <div class="error-head">
            <div class="question-tags">
              <span class="badge badge-teal">${escapeHtml(q.area)}</span>
              <span class="badge badge-outline">${escapeHtml(q.topic)}</span>
              ${q.year ? `<span class="badge badge-soft">EsSalud ${escapeHtml(q.year)}</span>` : ""}
              <span class="badge ${okKey ? "badge-green" : "badge-amber"}">${okKey ? `Clave ${LETTERS[q.correct]}` : "Clave pendiente"}</span>
              ${isDiff ? `<span class="badge badge-amber">Difícil</span>` : ""}
            </div>
            <div class="btn-row">
              <button class="btn-link" type="button" data-browse-action="practice" data-id="${escapeHtml(q.id)}">Practicar / Asignar clave</button>
              <button class="btn-link" style="color:var(--amber);" type="button" data-browse-action="difficult" data-id="${escapeHtml(q.id)}">${isDiff ? "Quitar difícil" : "Marcar difícil"}</button>
            </div>
          </div>
          <p class="strong" style="font-size:0.93rem;">${escapeHtml(q.question)}</p>
          <ul class="browse-options">${optsHtml}</ul>
        </article>`;
      })
      .join("");
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startQuizSession(customList, forcedMode) {
    const mode = forcedMode || document.querySelector('input[name="quizMode"]:checked').value;
    let pool = customList ? [...customList] : getFilteredQuestionsForQuiz();
    if (pool.length === 0) {
      showToast("No hay preguntas disponibles para iniciar la sesión.", "error");
      return;
    }

    if (!customList) {
      if ($("quizShuffleToggle").checked) pool = shuffle(pool);
      const countVal = $("quizCountSelect").value;
      if (countVal !== "ALL") pool = pool.slice(0, Number(countVal));
    }

    const totalSec = pool.length * SECONDS_PER_QUESTION;
    quiz = {
      mode,
      questions: pool,
      index: 0,
      answers: new Array(pool.length).fill(null),
      recorded: new Array(pool.length).fill(false),
      startedAt: Date.now(),
      remainingSec: totalSec,
      totalSec
    };

    $("quizSetupView").classList.add("hidden");
    $("quizReportView").classList.add("hidden");
    $("quizActiveView").classList.remove("hidden");
    $("quizModeBadge").textContent = mode === "exam" ? "Modo Simulacro" : "Modo Estudio";

    stopTimer();
    if (mode === "exam") {
      $("quizTimerBox").classList.remove("hidden");
      updateTimerDisplay();
      timerInterval = setInterval(() => {
        if (!quiz) return stopTimer();
        quiz.remainingSec -= 1;
        updateTimerDisplay();
        if (quiz.remainingSec <= 0) {
          stopTimer();
          showToast("Se agotó el tiempo del simulacro. Generando reporte...", "info");
          finishQuiz();
        }
      }, 1000);
    } else {
      $("quizTimerBox").classList.add("hidden");
    }

    renderActiveQuestion();
  }

  function updateTimerDisplay() {
    if (!quiz) return;
    $("quizTimerDisplay").textContent = formatDuration(quiz.remainingSec);
    $("quizTimerBox").classList.toggle("urgent", quiz.remainingSec <= 60);
  }

  function renderActiveQuestion() {
    if (!quiz) return;
    const q = quiz.questions[quiz.index];
    const total = quiz.questions.length;
    const chosen = quiz.answers[quiz.index];
    const qHasKey = hasKey(q);
    const isStudyRevealed = quiz.mode === "study" && chosen !== null;

    $("quizProgressText").textContent = `Pregunta ${quiz.index + 1} de ${total}`;
    $("quizProgressBar").style.width = `${Math.round(((quiz.index + 1) / total) * 100)}%`;
    $("qAreaBadge").textContent = q.area;
    $("qTopicBadge").textContent = q.year ? `${q.topic} · EsSalud ${q.year}` : q.topic;
    $("qStem").textContent = q.question;

    const isDiff = Boolean(state.errors[q.id]?.difficult);
    $("toggleDifficultBtn").classList.toggle("active", isDiff);
    $("toggleDifficultBtn").setAttribute("aria-pressed", String(isDiff));
    $("toggleDifficultText").textContent = isDiff ? "Marcada como difícil" : "Marcar pregunta difícil";

    const optsEl = $("qOptions");
    optsEl.innerHTML = q.options
      .map((opt, idx) => {
        const cls = ["option-btn"];
        if (isStudyRevealed && qHasKey) {
          if (idx === q.correct) cls.push("correct");
          else if (idx === chosen) cls.push("wrong");
        } else if (chosen === idx) {
          cls.push("selected");
        }
        return `
        <button class="${cls.join(" ")}" type="button" data-opt="${idx}" ${isStudyRevealed && qHasKey ? "disabled" : ""}>
          <span class="option-letter">${LETTERS[idx]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>`;
      })
      .join("");

    // Explicación en Modo Estudio
    const expBox = $("qExplanationBox");
    const assignBox = $("qAssignKeyBox");
    if (isStudyRevealed && qHasKey) {
      assignBox.classList.add("hidden");
      const ok = chosen === q.correct;
      expBox.classList.remove("hidden", "is-correct", "is-wrong");
      expBox.classList.add(ok ? "is-correct" : "is-wrong");
      $("expVerdict").textContent = ok
        ? `¡Correcto! Clave ${LETTERS[q.correct]}`
        : `Incorrecto. La clave correcta es ${LETTERS[q.correct]}`;
      $("expSource").textContent = q.source || "";
      $("expCorrectText").textContent = q.explanation || (q.userAssignedKey ? "Clave asignada y guardada por ti." : "");

      const distWrap = $("expDistractorsWrap");
      if (Array.isArray(q.distractors) && q.distractors.length > 0) {
        distWrap.classList.remove("hidden");
        $("expDistractorsList").innerHTML = q.distractors.map((d) => `<li>${escapeHtml(d)}</li>`).join("");
      } else {
        distWrap.classList.add("hidden");
      }
    } else if (quiz.mode === "study" && !qHasKey) {
      expBox.classList.add("hidden");
      assignBox.classList.remove("hidden");
      pendingAssignKeyIdx = null;
      $("assignKeyNote").value = q.explanation || "";
      $("assignKeyButtons").querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    } else {
      expBox.classList.add("hidden");
      assignBox.classList.add("hidden");
    }

    $("qPrevBtn").disabled = quiz.index === 0;
    const isLast = quiz.index === total - 1;
    $("qNextBtn").classList.toggle("hidden", isLast);
    $("qFinishBtn").classList.toggle("hidden", !isLast && quiz.mode === "study");

    // Mapa de navegación
    $("quizNavGrid").innerHTML = quiz.questions
      .map((item, idx) => {
        const cls = ["qnav-dot"];
        if (idx === quiz.index) cls.push("current");
        else if (quiz.answers[idx] !== null) cls.push("answered");
        if (state.errors[item.id]?.difficult) cls.push("difficult");
        return `<button class="${cls.join(" ")}" type="button" data-qnav="${idx}">${idx + 1}</button>`;
      })
      .join("");
  }

  function handleOptionClick(optIdx) {
    if (!quiz) return;
    const idx = quiz.index;
    const q = quiz.questions[idx];
    const qHasKey = hasKey(q);
    if (quiz.mode === "study" && qHasKey && quiz.answers[idx] !== null) return;

    quiz.answers[idx] = optIdx;
    if (quiz.mode === "study" && !quiz.recorded[idx]) {
      if (qHasKey) {
        const ok = optIdx === q.correct;
        Storage.recordAnswer(state, q, ok);
        quiz.recorded[idx] = true;
        persist();
        if (!ok) {
          showToast("Guardada en tu Cuaderno de Errores para repaso espaciado.", "info");
        } else if (state.errors[q.id]?.status === "mastered") {
          showToast("¡Excelente! Pregunta marcada como Superada (2/2 aciertos).", "success");
        }
      } else {
        Storage.recordAnswer(state, q, null);
        persist();
      }
    }
    renderActiveQuestion();
  }

  function finishQuiz() {
    if (!quiz) return;
    stopTimer();
    const durationSec = Math.max(1, Math.round((Date.now() - quiz.startedAt) / 1000));
    const total = quiz.questions.length;
    let gradedTotal = 0;
    let correct = 0;
    let pendingKeysCount = 0;
    const areaMap = {};

    quiz.questions.forEach((q, idx) => {
      const chosen = quiz.answers[idx];
      const qHasKey = hasKey(q);
      if (!qHasKey) {
        pendingKeysCount += 1;
        if (!quiz.recorded[idx] && chosen !== null) {
          Storage.recordAnswer(state, q, null);
          quiz.recorded[idx] = true;
        }
        return;
      }
      gradedTotal += 1;
      const ok = chosen === q.correct;
      if (ok) correct += 1;
      if (!quiz.recorded[idx] && chosen !== null) {
        Storage.recordAnswer(state, q, ok);
        quiz.recorded[idx] = true;
      }
      if (!areaMap[q.area]) areaMap[q.area] = { total: 0, correct: 0 };
      areaMap[q.area].total += 1;
      if (ok) areaMap[q.area].correct += 1;
    });

    const avgSec = durationSec / total;
    if (gradedTotal > 0) {
      state.sessions.unshift({
        date: Storage.todayISO(),
        mode: quiz.mode,
        total: gradedTotal,
        correct,
        durationSec,
        avgSec,
        areaBreakdown: areaMap
      });
      state.sessions = state.sessions.slice(0, 30);
    }
    persist();

    const pct = gradedTotal > 0 ? Math.round((correct / gradedTotal) * 100) : 0;
    $("quizActiveView").classList.add("hidden");
    $("quizReportView").classList.remove("hidden");
    $("reportScoreTitle").textContent = gradedTotal > 0 ? `${correct} / ${gradedTotal}` : `${total} revisadas`;
    $("reportSummaryText").textContent =
      pendingKeysCount > 0
        ? `Incluye ${pendingKeysCount} pregunta(s) del banco histórico sin clave asignada (no cuentan en contra del puntaje).`
        : pct >= 75
          ? "¡Gran rendimiento! Sigue reforzando los puntos débiles."
          : pct >= 50
            ? "Buen avance. Repasa tus errores en el Cuaderno de Errores para fijar las perlas."
            : "Sesión diagnóstica completada. Enfócate en los temas fallados y vuelve a intentarlo.";
    $("reportPct").textContent = gradedTotal > 0 ? `${pct}%` : "—";
    $("reportTotalTime").textContent = formatDuration(durationSec);
    $("reportAvgTime").textContent = `${Math.round(avgSec)}s`;

    // Desglose por área
    const breakdownEntries = Object.entries(areaMap);
    $("reportAreaBreakdown").innerHTML = breakdownEntries.length > 0
      ? breakdownEntries
          .map(([area, st]) => {
            const aPct = Math.round((st.correct / st.total) * 100);
            const color = aPct >= 75 ? "var(--green)" : aPct >= 50 ? "var(--amber)" : "var(--red)";
            return `
            <div class="chart-row">
              <div class="chart-label">${escapeHtml(area)}</div>
              <div class="chart-bar-bg"><div class="chart-bar-fill" style="width:${aPct}%;background:${color};"></div></div>
              <div class="chart-val">${st.correct}/${st.total}</div>
            </div>`;
          })
          .join("")
      : `<p class="muted small">Todas las preguntas de esta sesión aún tenían clave pendiente.</p>`;

    // Revisión detallada
    $("reportQuestionsList").innerHTML = quiz.questions
      .map((q, idx) => {
        const chosen = quiz.answers[idx];
        const qHasKey = hasKey(q);
        const ok = qHasKey && chosen === q.correct;
        const chosenLabel = chosen === null ? "Sin responder" : `${LETTERS[chosen]}) ${q.options[chosen]}`;
        return `
        <div class="report-item ${!qHasKey ? "" : ok ? "is-ok" : "is-err"}">
          <div class="question-tags">
            <span class="badge ${!qHasKey ? "badge-amber" : ok ? "badge-green" : "badge-red"}">${!qHasKey ? "Clave pendiente" : ok ? "Correcta" : "Incorrecta"}</span>
            <span class="badge badge-soft">${escapeHtml(q.area)}</span>
            <span class="badge badge-outline">${escapeHtml(q.topic)}</span>
          </div>
          <p class="strong" style="font-size:0.93rem;">${idx + 1}. ${escapeHtml(q.question)}</p>
          <p class="small"><strong>Tu respuesta:</strong> ${escapeHtml(chosenLabel)}</p>
          <p class="small"><strong>Clave correcta:</strong> ${qHasKey ? `${LETTERS[q.correct]}) ${escapeHtml(q.options[q.correct])}` : "Sin asignar (ábrela en Modo Estudio o Explorar Banco)"}</p>
          ${q.explanation ? `<p class="small muted">${escapeHtml(q.explanation)}</p>` : ""}
        </div>`;
      })
      .join("");

    quiz = null;
  }

  // ==================== MÓDULO 4: CUADERNO DE ERRORES ====================
  function renderErrors() {
    const allQ = Storage.getAllQuestions(state);
    const qMap = new Map(allQ.map((q) => [q.id, q]));
    const records = Object.values(state.errors).filter((r) => qMap.has(r.questionId));

    const pendingCount = records.filter((r) => r.status !== "mastered").length;
    const progressCount = records.filter((r) => r.status !== "mastered" && r.consecutiveCorrect === 1).length;
    const masteredCount = records.filter((r) => r.status === "mastered").length;
    const diffCount = records.filter((r) => r.difficult).length;

    $("errKpiPending").textContent = String(pendingCount);
    $("errKpiProgress").textContent = String(progressCount);
    $("errKpiMastered").textContent = String(masteredCount);
    $("errKpiDifficult").textContent = String(diffCount);
    $("startErrorsReviewBtn").disabled = pendingCount === 0;

    const search = ($("errorSearchInput").value || "").trim().toLowerCase();
    const areaFilter = $("errorAreaFilter").value || "ALL";
    const statusFilter = $("errorStatusFilter").value || "pending";

    const filtered = records
      .map((rec) => ({ rec, q: qMap.get(rec.questionId) }))
      .filter(({ rec, q }) => {
        if (areaFilter !== "ALL" && q.area !== areaFilter) return false;
        if (statusFilter === "pending" && rec.status === "mastered") return false;
        if (statusFilter === "mastered" && rec.status !== "mastered") return false;
        if (search) {
          const hay = `${q.question} ${q.topic} ${q.area} ${q.explanation}`.toLowerCase();
          if (!hay.includes(search)) return false;
        }
        return true;
      })
      .sort((a, b) => String(b.rec.failedAt).localeCompare(String(a.rec.failedAt)));

    $("errorCountLabel").textContent = `${filtered.length} ${filtered.length === 1 ? "registro" : "registros"}`;
    const container = $("errorsListContainer");

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>${statusFilter === "pending" ? "¡No tienes errores pendientes!" : "Sin registros en este filtro"}</h3>
          <p class="small">Las preguntas que falles o marques como difíciles en Simulacro se guardarán aquí automáticamente.</p>
        </div>`;
      return;
    }

    container.innerHTML = filtered
      .map(({ rec, q }) => {
        const mastered = rec.status === "mastered";
        const c = rec.consecutiveCorrect || 0;
        return `
        <article class="error-card ${mastered ? "is-mastered" : ""}">
          <div class="error-head">
            <div class="error-tags">
              <span class="badge ${mastered ? "badge-green" : "badge-red"}">${mastered ? "Superada" : "Pendiente"}</span>
              <span class="badge badge-teal">${escapeHtml(q.area)}</span>
              <span class="badge badge-outline">${escapeHtml(q.topic)}</span>
              ${rec.difficult ? `<span class="badge badge-amber">Difícil</span>` : ""}
              <span class="muted small">Fecha: ${escapeHtml(rec.failedAt || "—")}</span>
            </div>
            <div class="streak-pips" title="Aciertos consecutivos para superar">
              <span>Racha:</span>
              <span class="pip ${c >= 1 || mastered ? "filled" : ""}"></span>
              <span class="pip ${c >= 2 || mastered ? "filled" : ""}"></span>
              <span>${mastered ? "2/2" : `${c}/2`}</span>
            </div>
          </div>
          <p class="strong" style="font-size:0.95rem;">${escapeHtml(q.question)}</p>
          <div class="error-answer">
            ${hasKey(q)
              ? `<strong>Clave ${LETTERS[q.correct]}:</strong> ${escapeHtml(q.options[q.correct])}`
              : `<strong>Clave pendiente de asignar</strong>`}
            ${q.explanation ? `<p class="muted small" style="margin-top:4px;">${escapeHtml(q.explanation)}</p>` : ""}
          </div>
          <div class="topic-foot">
            <span>${rec.timesFailed > 0 ? `Fallada ${rec.timesFailed} ${rec.timesFailed === 1 ? "vez" : "veces"}` : "Guardada por marca de dificultad"}</span>
            <div class="btn-row">
              <button class="btn-link" type="button" data-err-action="practice-one" data-id="${escapeHtml(q.id)}">Repasar ahora</button>
              <button class="btn-link" style="color:var(--red);" type="button" data-err-action="remove" data-id="${escapeHtml(q.id)}">Quitar</button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  // ==================== MÓDULO: ATLAS (MINIESQUEMAS, CUADROS, RESÚMENES, NEMOTECNIAS) ====================
  function renderAtlas() {
    const atlas = window.ESSALUD_ATLAS || { schemes: [], tables: [], summaries: [], mnemonics: [] };
    const search = ($("atlasSearchInput").value || "").trim().toLowerCase();
    const areaFilter = $("atlasAreaFilter").value || "ALL";
    const typeFilter = $("atlasTypeFilter").value || "ALL";

    const match = (area, text) => {
      if (areaFilter !== "ALL" && area !== areaFilter) return false;
      if (search && !text.toLowerCase().includes(search)) return false;
      return true;
    };

    const schemes = (typeFilter === "ALL" || typeFilter === "schemes")
      ? (atlas.schemes || []).filter((s) => match(s.area, `${s.title} ${s.area} ${s.pearl || ""} ${(s.steps || []).map((x) => `${x.label} ${x.title} ${x.detail}`).join(" ")}`))
      : [];
    const tables = (typeFilter === "ALL" || typeFilter === "tables")
      ? (atlas.tables || []).filter((t) => match(t.area, `${t.title} ${t.area} ${(t.headers || []).join(" ")} ${(t.rows || []).flat().join(" ")}`))
      : [];
    const summaries = (typeFilter === "ALL" || typeFilter === "summaries")
      ? (atlas.summaries || []).filter((s) => match(s.area, `${s.title} ${s.area} ${(s.bullets || []).join(" ")}`))
      : [];
    const mnemonics = (typeFilter === "ALL" || typeFilter === "mnemonics")
      ? (atlas.mnemonics || []).filter((m) => match(m.area, `${m.acronym} ${m.area} ${m.hook || ""} ${(m.expansion || []).flat().join(" ")}`))
      : [];

    const totalShown = schemes.length + tables.length + summaries.length + mnemonics.length;
    $("atlasCountLabel").textContent = `${totalShown} ${totalShown === 1 ? "recurso" : "recursos"}`;

    const parts = [];

    if (schemes.length > 0) {
      parts.push(`
      <div class="atlas-section">
        <h2 class="atlas-section-title">Miniesquemas y Algoritmos Clínicos <span class="count-pill">${schemes.length}</span></h2>
        <div class="schemes-grid">
          ${schemes.map((s) => `
            <article class="scheme-card">
              <div class="card-header-compact">
                <div class="question-tags">
                  <span class="badge badge-teal">${escapeHtml(s.area)}</span>
                  <span class="badge badge-red">${escapeHtml(s.tag || "Alta")}</span>
                </div>
                <button class="btn-link" type="button" data-atlas-copy="schemes" data-id="${escapeHtml(s.id)}">Copiar Markdown</button>
              </div>
              <h3 class="card-title">${escapeHtml(s.title)}</h3>
              <div class="flow-steps">
                ${(s.steps || []).map((st, idx) => `
                  ${idx > 0 ? `<div class="flow-arrow" aria-hidden="true">↓</div>` : ""}
                  <div class="flow-step tone-${escapeHtml(st.tone || "neutral")}">
                    <span class="flow-step-label">${escapeHtml(st.label)}</span>
                    <div class="flow-step-body">
                      <strong>${escapeHtml(st.title)}</strong>
                      <span>${escapeHtml(st.detail)}</span>
                    </div>
                  </div>
                `).join("")}
              </div>
              ${s.pearl ? `<div class="pearl-strip"><strong>Perla:</strong> ${escapeHtml(s.pearl)}</div>` : ""}
            </article>
          `).join("")}
        </div>
      </div>`);
    }

    if (tables.length > 0) {
      parts.push(`
      <div class="atlas-section">
        <h2 class="atlas-section-title">Cuadros Comparativos <span class="count-pill">${tables.length}</span></h2>
        <div class="tables-stack">
          ${tables.map((t) => `
            <article class="table-card">
              <div class="card-header-compact">
                <div class="question-tags">
                  <span class="badge badge-teal">${escapeHtml(t.area)}</span>
                </div>
                <button class="btn-link" type="button" data-atlas-copy="tables" data-id="${escapeHtml(t.id)}">Copiar Markdown</button>
              </div>
              <h3 class="card-title">${escapeHtml(t.title)}</h3>
              <div class="comp-table-wrap">
                <table class="comp-table">
                  <thead>
                    <tr>${(t.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
                  </thead>
                  <tbody>
                    ${(t.rows || []).map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}
                  </tbody>
                </table>
              </div>
            </article>
          `).join("")}
        </div>
      </div>`);
    }

    if (summaries.length > 0) {
      parts.push(`
      <div class="atlas-section">
        <h2 class="atlas-section-title">Miniresúmenes Express <span class="count-pill">${summaries.length}</span></h2>
        <div class="summaries-grid">
          ${summaries.map((s) => `
            <article class="summary-card">
              <div class="card-header-compact">
                <span class="badge badge-teal">${escapeHtml(s.area)}</span>
                <button class="btn-link" type="button" data-atlas-copy="summaries" data-id="${escapeHtml(s.id)}">Copiar Markdown</button>
              </div>
              <h3 class="card-title">${escapeHtml(s.title)}</h3>
              <ul class="summary-list">
                ${(s.bullets || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
              </ul>
            </article>
          `).join("")}
        </div>
      </div>`);
    }

    if (mnemonics.length > 0) {
      parts.push(`
      <div class="atlas-section">
        <h2 class="atlas-section-title">Nemotecnias de Oro <span class="count-pill">${mnemonics.length}</span></h2>
        <div class="mnemonics-grid">
          ${mnemonics.map((m) => `
            <article class="mnemonic-card">
              <div class="card-header-compact">
                <span class="badge badge-purple">${escapeHtml(m.area)}</span>
                <button class="btn-link" type="button" data-atlas-copy="mnemonics" data-id="${escapeHtml(m.id)}">Copiar MD</button>
              </div>
              <div class="mnemonic-acronym">${escapeHtml(m.acronym)}</div>
              <div class="mnemonic-items">
                ${(m.expansion || []).map(([k, v]) => `
                  <div class="mn-row">
                    <span class="mn-key">${escapeHtml(k)}</span>
                    <span>${escapeHtml(v)}</span>
                  </div>
                `).join("")}
              </div>
              ${m.hook ? `<div class="pearl-strip">${escapeHtml(m.hook)}</div>` : ""}
            </article>
          `).join("")}
        </div>
      </div>`);
    }

    $("atlasContentContainer").innerHTML = parts.length > 0
      ? parts.join("")
      : `<div class="empty-state"><h3>Sin recursos coincidentes</h3><p class="small">Prueba buscando otro término o cambiando el área.</p></div>`;
  }

  // ==================== MÓDULO 5: EXPORTACIONES ====================
  function renderExportsHub() {
    const scope = $("mdScopeSelect").value || "topics";
    const areaFilter = $("mdAreaFilter").value || "ALL";
    const md = Exports.buildMarkdown({
      scope,
      topics: state.topics,
      questions: Storage.getAllQuestions(state),
      errorsMap: state.errors,
      areaFilter
    });
    $("mdPreviewTextarea").value = md;
  }

  function triggerExportErrorsAnki(areaFilter) {
    const res = Exports.buildErrorsAnkiCsv(Storage.getAllQuestions(state), state.errors, areaFilter);
    if (res.count === 0) {
      showToast("No hay errores guardados para exportar en esta área.", "info");
      return;
    }
    const suffix = areaFilter && areaFilter !== "ALL" ? `_${areaFilter.replace(/\s+/g, "_")}` : "";
    Exports.downloadFile(`essalud_errores_anki${suffix}.csv`, res.csv, "text/csv;charset=utf-8");
    showToast(`Exportadas ${res.count} tarjetas de errores para Anki.`, "success");
  }

  function triggerExportTopicsAnki(areaFilter) {
    const res = Exports.buildTopicsAnkiCsv(state.topics, areaFilter);
    if (res.count === 0) {
      showToast("No hay temas para exportar en esta área.", "info");
      return;
    }
    Exports.downloadFile("essalud_temas_perlas_anki.csv", res.csv, "text/csv;charset=utf-8");
    showToast(`Exportadas ${res.count} perlas de temas para Anki.`, "success");
  }

  function triggerExportAllQuestionsAnki(areaFilter) {
    const res = Exports.buildQuestionsAnkiCsv(Storage.getAllQuestions(state), areaFilter);
    Exports.downloadFile("essalud_banco_anki.csv", res.csv, "text/csv;charset=utf-8");
    showToast(`Exportadas ${res.count} preguntas del banco para Anki.`, "success");
  }

  // ==================== INICIALIZACIÓN DE EVENTOS ====================
  function bindEvents() {
    // Navegación
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchModule(btn.dataset.module));
    });
    $("openSidebarBtn").addEventListener("click", () => {
      $("sidebar").classList.add("open");
      $("sidebarBackdrop").classList.add("open");
    });
    $("closeSidebarBtn").addEventListener("click", closeSidebar);
    $("sidebarBackdrop").addEventListener("click", closeSidebar);

    // Tema
    $("themeToggleSidebar").addEventListener("click", toggleTheme);
    $("themeToggleTop").addEventListener("click", toggleTheme);

    // Modales
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => closeModal(el.dataset.closeModal));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal:not(.hidden)").forEach((m) => m.classList.add("hidden"));
      }
    });

    // Dashboard: fecha de examen
    $("editExamDateBtn").addEventListener("click", () => $("examDateEditor").classList.toggle("hidden"));
    $("cancelExamDateBtn").addEventListener("click", () => $("examDateEditor").classList.add("hidden"));
    $("saveExamDateBtn").addEventListener("click", () => {
      const val = $("examDateInput").value;
      if (!val) {
        showToast("Selecciona una fecha válida.", "error");
        return;
      }
      state.examDate = val;
      $("examDateEditor").classList.add("hidden");
      persist();
      renderDashboard();
      showToast("Fecha del examen actualizada.", "success");
    });

    // Dashboard: métrica de gráfico
    $("chartMetricSwitch").addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      chartMetric = btn.dataset.metric;
      $("chartMetricSwitch").querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderAreaChart();
    });

    // Dashboard: acciones rápidas y respaldo JSON
    $("quickStartQuizBtn").addEventListener("click", () => {
      switchModule("quiz");
      const all = shuffle(Storage.getAllQuestions(state)).slice(0, 10);
      startQuizSession(all, "exam");
    });
    $("quickReviewErrorsBtn").addEventListener("click", () => switchModule("errors"));

    $("exportBackupBtn").addEventListener("click", () => {
      const payload = JSON.stringify(state, null, 2);
      Exports.downloadFile(`essalud_master_respaldo_${Storage.todayISO()}.json`, payload, "application/json;charset=utf-8");
      showToast("Copia de seguridad JSON descargada.", "success");
    });

    $("importBackupInput").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          state = Storage.mergeWithDefaults(parsed);
          applyTheme();
          persist();
          renderDashboard();
          showToast("Respaldo restaurado correctamente.", "success");
        } catch (err) {
          showToast(`Archivo JSON inválido: ${err.message}`, "error");
        }
      };
      reader.readAsText(file, "utf-8");
      e.target.value = "";
    });

    $("resetProgressBtn").addEventListener("click", () => {
      if (!confirm("¿Seguro que deseas reiniciar todo tu progreso? Esta acción no se puede deshacer (exporta un respaldo antes si lo necesitas).")) {
        return;
      }
      const keepTheme = state.theme;
      state = Storage.createDefaultState();
      state.theme = keepTheme;
      persist();
      renderDashboard();
      showToast("Progreso reiniciado.", "info");
    });

    // Checklist: filtros y acciones
    $("topicSearchInput").addEventListener("input", renderChecklist);
    $("topicAreaFilter").addEventListener("change", renderChecklist);
    $("topicStatusFilter").addEventListener("change", renderChecklist);
    $("topicsSummaryChips").addEventListener("click", (e) => {
      const chip = e.target.closest(".area-chip");
      if (!chip) return;
      $("topicAreaFilter").value = chip.dataset.area;
      renderChecklist();
    });

    $("topicsListContainer").addEventListener("change", (e) => {
      if (e.target.dataset.action === "status") {
        const topic = state.topics.find((t) => t.id === e.target.dataset.id);
        if (!topic) return;
        topic.status = e.target.value;
        topic.lastReview = Storage.todayISO();
        Storage.touchStreak(state);
        persist();
        const card = e.target.closest(".topic-card");
        if (card) {
          card.dataset.status = topic.status;
          const lr = card.querySelector('[data-role="lastReview"]');
          if (lr) lr.textContent = `Último repaso: ${topic.lastReview}`;
        }
        // actualizar chips
        const areaFilter = $("topicAreaFilter").value || "ALL";
        const chipBtns = $("topicsSummaryChips").querySelectorAll(".area-chip");
        chipBtns.forEach((b) => {
          const a = b.dataset.area;
          if (a === "ALL") b.textContent = `Todas (${state.topics.length})`;
          else {
            const list = state.topics.filter((t) => t.area === a);
            const dom = list.filter((t) => t.status === "dominado").length;
            b.textContent = `${a} (${dom}/${list.length})`;
          }
          b.classList.toggle("active", a === areaFilter);
        });
      }
    });

    let pearlSaveTimer = null;
    $("topicsListContainer").addEventListener("input", (e) => {
      if (e.target.dataset.action === "pearl") {
        const topic = state.topics.find((t) => t.id === e.target.dataset.id);
        if (!topic) return;
        topic.pearl = e.target.value;
        clearTimeout(pearlSaveTimer);
        pearlSaveTimer = setTimeout(() => {
          persist();
        }, 250);
      }
    });

    $("topicsListContainer").addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const id = btn.dataset.id;
      if (btn.dataset.action === "copy-md") {
        const topic = state.topics.find((t) => t.id === id);
        if (!topic) return;
        const ok = await Exports.copyText(Exports.buildTopicMarkdown(topic));
        showToast(ok ? "Perla copiada en Markdown para Obsidian." : "No se pudo copiar al portapapeles.", ok ? "success" : "error");
      } else if (btn.dataset.action === "delete-topic") {
        state.topics = state.topics.filter((t) => t.id !== id);
        persist();
        renderChecklist();
        showToast("Tema eliminado.", "info");
      }
    });

    $("topicsCopyMdBtn").addEventListener("click", async () => {
      const areaFilter = $("topicAreaFilter").value || "ALL";
      const md = Exports.buildMarkdown({ scope: "topics", topics: state.topics, areaFilter });
      const ok = await Exports.copyText(md);
      showToast(ok ? "Resumen de temas copiado en Markdown." : "No se pudo copiar.", ok ? "success" : "error");
    });
    $("topicsExportAnkiBtn").addEventListener("click", () => {
      triggerExportTopicsAnki($("topicAreaFilter").value || "ALL");
    });
    $("topicsExportErrorsAnkiBtn").addEventListener("click", () => {
      triggerExportErrorsAnki($("topicAreaFilter").value || "ALL");
    });

    // Modal Añadir Tema
    $("openAddTopicModalBtn").addEventListener("click", () => {
      $("topicForm").reset();
      openModal("topicModal");
    });
    $("topicForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("topicTitleInput").value.trim();
      const area = $("topicAreaInput").value;
      const priority = $("topicPriorityInput").value;
      const pearl = $("topicPearlInput").value.trim();
      if (!title) return;
      state.topics.unshift({
        id: `custom-${Date.now()}`,
        area,
        title,
        priority,
        pearl,
        status: "sin_iniciar",
        lastReview: "",
        custom: true
      });
      persist();
      closeModal("topicModal");
      renderChecklist();
      showToast("Nuevo tema añadido a tu checklist.", "success");
    });

    // Quiz setup & subnav
    $("quizSubnav").addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      const tab = btn.dataset.quiztab;
      $("quizSubnav").querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      $("quizSessionTab").classList.toggle("hidden", tab !== "session");
      $("quizBrowseTab").classList.toggle("hidden", tab !== "browse");
      if (tab === "browse") {
        browsePage = 1;
        renderBrowseBank();
      }
    });

    $("quizAreaSelect").addEventListener("change", () => {
      populateSubtopicSelect();
      renderQuizSetup();
    });
    $("quizSubtopicSelect").addEventListener("change", renderQuizSetup);
    $("quizFilterSelect").addEventListener("change", renderQuizSetup);
    $("quizCountSelect").addEventListener("change", renderQuizSetup);
    $("startQuizBtn").addEventListener("click", () => startQuizSession(null, null));

    // Explorar banco
    $("browseSearchInput").addEventListener("input", () => { browsePage = 1; renderBrowseBank(); });
    $("browseAreaFilter").addEventListener("change", () => { browsePage = 1; renderBrowseBank(); });
    $("browseKeyFilter").addEventListener("change", () => { browsePage = 1; renderBrowseBank(); });
    $("browsePrevPageBtn").addEventListener("click", () => { browsePage -= 1; renderBrowseBank(); });
    $("browseNextPageBtn").addEventListener("click", () => { browsePage += 1; renderBrowseBank(); });
    $("browseListContainer").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-browse-action]");
      if (!btn) return;
      const id = btn.dataset.id;
      if (btn.dataset.browseAction === "practice") {
        const q = Storage.getAllQuestions(state).find((item) => item.id === id);
        if (!q) return;
        startQuizSession([q], "study");
      } else if (btn.dataset.browseAction === "difficult") {
        const on = Storage.toggleDifficult(state, id);
        persist();
        renderBrowseBank();
        showToast(on ? "Añadida al Cuaderno de Errores como difícil." : "Marca difícil quitada.", "info");
      }
    });

    // Asignar clave oficial a preguntas históricas sin clave impresa
    $("assignKeyButtons").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-assign-key]");
      if (!btn) return;
      pendingAssignKeyIdx = Number(btn.dataset.assignKey);
      $("assignKeyButtons").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
    });
    $("saveAssignedKeyBtn").addEventListener("click", () => {
      if (!quiz) return;
      if (pendingAssignKeyIdx === null) {
        showToast("Selecciona primero la alternativa correcta (A–E).", "error");
        return;
      }
      const q = quiz.questions[quiz.index];
      const note = $("assignKeyNote").value.trim();
      Storage.saveUserKey(state, q.id, pendingAssignKeyIdx, note);
      // Actualizar copia en memoria de la sesión actual
      q.correct = pendingAssignKeyIdx;
      if (note) q.explanation = note;
      q.userAssignedKey = true;

      if (quiz.answers[quiz.index] !== null && !quiz.recorded[quiz.index]) {
        Storage.recordAnswer(state, q, quiz.answers[quiz.index] === q.correct);
        quiz.recorded[quiz.index] = true;
      }
      persist();
      renderActiveQuestion();
      showToast(`Clave ${LETTERS[pendingAssignKeyIdx]} guardada en tu navegador.`, "success");
    });

    $("exportBankJsonBtn").addEventListener("click", () => {
      const all = Storage.getAllQuestions(state);
      Exports.downloadFile("essalud_banco_preguntas.json", JSON.stringify(all, null, 2), "application/json;charset=utf-8");
      showToast(`Banco descargado (${all.length} preguntas).`, "success");
    });

    $("qOptions").addEventListener("click", (e) => {
      const btn = e.target.closest(".option-btn");
      if (!btn || btn.disabled) return;
      handleOptionClick(Number(btn.dataset.opt));
    });

    $("quizNavGrid").addEventListener("click", (e) => {
      const dot = e.target.closest("[data-qnav]");
      if (!dot || !quiz) return;
      quiz.index = Number(dot.dataset.qnav);
      renderActiveQuestion();
    });

    $("qPrevBtn").addEventListener("click", () => {
      if (!quiz || quiz.index === 0) return;
      quiz.index -= 1;
      renderActiveQuestion();
    });

    $("qNextBtn").addEventListener("click", () => {
      if (!quiz || quiz.index >= quiz.questions.length - 1) return;
      quiz.index += 1;
      renderActiveQuestion();
    });

    $("qFinishBtn").addEventListener("click", finishQuiz);

    $("quizExitBtn").addEventListener("click", () => {
      if (!confirm("¿Salir de la sesión actual? El progreso parcial no finalizado en Modo Simulacro no se registrará.")) {
        return;
      }
      quiz = null;
      renderQuizSetup();
    });

    $("toggleDifficultBtn").addEventListener("click", () => {
      if (!quiz) return;
      const q = quiz.questions[quiz.index];
      const on = Storage.toggleDifficult(state, q.id);
      persist();
      renderActiveQuestion();
      showToast(on ? "Pregunta marcada como difícil y añadida al Cuaderno de Errores." : "Se quitó la marca de difícil.", "info");
    });

    $("reportReviewErrorsBtn").addEventListener("click", () => switchModule("errors"));
    $("reportNewQuizBtn").addEventListener("click", renderQuizSetup);

    // Modal Añadir Pregunta Manual
    $("openAddQuestionModalBtn").addEventListener("click", () => {
      $("questionForm").reset();
      openModal("questionModal");
    });
    $("questionForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const newQ = {
        id: `q-manual-${Date.now()}`,
        area: $("newQArea").value,
        topic: $("newQTopic").value.trim(),
        question: $("newQStem").value.trim(),
        options: [
          $("newQOptA").value.trim(),
          $("newQOptB").value.trim(),
          $("newQOptC").value.trim(),
          $("newQOptD").value.trim(),
          $("newQOptE").value.trim()
        ],
        correct: Number($("newQCorrect").value),
        explanation: $("newQExp").value.trim(),
        distractors: $("newQDistractors")
          .value.split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        source: $("newQSource").value.trim() || "Pregunta añadida",
        custom: true
      };
      state.customQuestions.push(newQ);
      persist();
      closeModal("questionModal");
      renderQuizSetup();
      showToast("Pregunta añadida al banco correctamente.", "success");
    });

    // Modal Importar Lote JSON / CSV
    $("openImportQuestionsModalBtn").addEventListener("click", () => {
      $("importQuestionsFeedback").textContent = "";
      openModal("importQuestionsModal");
    });

    $("importQuestionsFileInput").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        $("importQuestionsTextarea").value = String(reader.result || "");
        $("importQuestionsFeedback").textContent = `Archivo cargado: ${file.name}. Haz clic en "Importar preguntas".`;
      };
      reader.readAsText(file, "utf-8");
      e.target.value = "";
    });

    $("processImportQuestionsBtn").addEventListener("click", () => {
      const raw = $("importQuestionsTextarea").value;
      const { valid, errors } = Exports.parseImportedQuestions(raw, AREAS);
      if (valid.length === 0) {
        $("importQuestionsFeedback").textContent = `No se pudo importar ninguna pregunta. ${errors.slice(0, 3).join(" | ")}`;
        showToast("Revisa el formato JSON/CSV.", "error");
        return;
      }
      state.customQuestions.push(...valid);
      persist();
      renderQuizSetup();
      const warn = errors.length > 0 ? ` (${errors.length} con observaciones omitidas)` : "";
      $("importQuestionsFeedback").textContent = `¡Se importaron ${valid.length} preguntas correctamente!${warn}`;
      showToast(`Importadas ${valid.length} preguntas al banco.`, "success");
      $("importQuestionsTextarea").value = "";
      if (errors.length === 0) closeModal("importQuestionsModal");
    });

    $("downloadSampleCsvBtn").addEventListener("click", () => {
      const sample = [
        "area,topic,question,optionA,optionB,optionC,optionD,optionE,correct,explanation,distractors,source",
        `"Cirugía","Hernias","¿Cuál es la hernia con mayor riesgo de estrangulación en mujeres?","Inguinal directa","Inguinal indirecta","Femoral (crural)","Umbilical","Epigástrica","C","La hernia femoral pasa por un anillo estrecho y rígido, por lo que tiene mayor tasa de estrangulación.","A) Más común en varones adultos.||B) Es la más frecuente en general pero con menor estrangulación que la femoral.","EsSalud"`
      ].join("\r\n");
      Exports.downloadFile("plantilla_preguntas_essalud.csv", "\uFEFF" + sample, "text/csv;charset=utf-8");
    });

    $("downloadSampleJsonBtn").addEventListener("click", () => {
      const sample = [
        {
          area: "Obstetricia",
          topic: "RPM",
          question: "Gestante de 31 semanas con pérdida de líquido amniótico claro por genitales, sin fiebre ni dinámica uterina. ¿Cuál es el manejo de elección?",
          options: [
            "Inducción inmediata del parto",
            "Antibióticos de latencia más corticoides para maduración pulmonar",
            "Solo analgesia y alta",
            "Histerectomía obstétrica",
            "Tacto vaginal seriado cada hora"
          ],
          correct: 1,
          explanation: "En RPM pretérmino (<34 ss) sin signos de infección se indica maduración pulmonar con corticoides y antibioticoterapia de latencia (ampicilina + eritromicina).",
          distractors: ["E) Evitar tactos vaginales innecesarios por riesgo de infección."],
          source: "MINSA"
        }
      ];
      Exports.downloadFile("plantilla_preguntas_essalud.json", JSON.stringify(sample, null, 2), "application/json;charset=utf-8");
    });

    // Cuaderno de errores
    $("errorSearchInput").addEventListener("input", renderErrors);
    $("errorAreaFilter").addEventListener("change", renderErrors);
    $("errorStatusFilter").addEventListener("change", renderErrors);

    $("startErrorsReviewBtn").addEventListener("click", () => {
      const qMap = new Map(Storage.getAllQuestions(state).map((q) => [q.id, q]));
      const pendingList = Object.values(state.errors)
        .filter((r) => r.status !== "mastered")
        .map((r) => qMap.get(r.questionId))
        .filter(Boolean);
      if (pendingList.length === 0) {
        showToast("No tienes errores pendientes por repasar.", "info");
        return;
      }
      switchModule("quiz");
      startQuizSession(shuffle(pendingList), "study");
    });

    $("errorsExportAnkiBtn").addEventListener("click", () => {
      triggerExportErrorsAnki($("errorAreaFilter").value || "ALL");
    });

    $("errorsCopyMdBtn").addEventListener("click", async () => {
      const md = Exports.buildMarkdown({
        scope: "errors",
        questions: Storage.getAllQuestions(state),
        errorsMap: state.errors,
        areaFilter: $("errorAreaFilter").value || "ALL"
      });
      const ok = await Exports.copyText(md);
      showToast(ok ? "Errores copiados en Markdown para Obsidian." : "No se pudo copiar.", ok ? "success" : "error");
    });

    $("errorsListContainer").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-err-action]");
      if (!btn) return;
      const id = btn.dataset.id;
      if (btn.dataset.errAction === "remove") {
        delete state.errors[id];
        persist();
        renderErrors();
        showToast("Registro eliminado del cuaderno de errores.", "info");
      } else if (btn.dataset.errAction === "practice-one") {
        const q = Storage.getAllQuestions(state).find((item) => item.id === id);
        if (!q) return;
        switchModule("quiz");
        startQuizSession([q], "study");
      }
    });

    // Atlas: filtros y copiado Markdown
    $("atlasSearchInput").addEventListener("input", renderAtlas);
    $("atlasAreaFilter").addEventListener("change", renderAtlas);
    $("atlasTypeFilter").addEventListener("change", () => {
      const val = $("atlasTypeFilter").value;
      $("atlasTabs").querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.atlasTab === val));
      renderAtlas();
    });
    $("atlasTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      const val = btn.dataset.atlasTab;
      $("atlasTypeFilter").value = val;
      $("atlasTabs").querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderAtlas();
    });
    $("atlasContentContainer").addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-atlas-copy]");
      if (!btn) return;
      const type = btn.dataset.atlasCopy;
      const id = btn.dataset.id;
      const item = ((window.ESSALUD_ATLAS || {})[type] || []).find((x) => x.id === id);
      if (!item) return;
      const ok = await Exports.copyText(Exports.buildAtlasItemMarkdown(type, item));
      showToast(ok ? "Copiado en Markdown listo para Obsidian." : "No se pudo copiar.", ok ? "success" : "error");
    });

    // Hub de Exportaciones
    $("hubExportErrorsAnkiBtn").addEventListener("click", () => {
      triggerExportErrorsAnki($("ankiAreaFilter").value || "ALL");
    });
    $("hubExportTopicsAnkiBtn").addEventListener("click", () => {
      triggerExportTopicsAnki($("ankiAreaFilter").value || "ALL");
    });
    $("hubExportAllQAnkiBtn").addEventListener("click", () => {
      triggerExportAllQuestionsAnki($("ankiAreaFilter").value || "ALL");
    });

    $("mdScopeSelect").addEventListener("change", renderExportsHub);
    $("mdAreaFilter").addEventListener("change", renderExportsHub);
    $("hubCopyMdBtn").addEventListener("click", async () => {
      const md = $("mdPreviewTextarea").value;
      const ok = await Exports.copyText(md);
      showToast(ok ? "Markdown copiado listo para pegar en Obsidian." : "No se pudo copiar.", ok ? "success" : "error");
    });
    $("hubDownloadMdBtn").addEventListener("click", () => {
      const md = $("mdPreviewTextarea").value;
      Exports.downloadFile(`essalud_resumen_${Storage.todayISO()}.md`, md, "text/markdown;charset=utf-8");
      showToast("Archivo .md descargado para Obsidian.", "success");
    });
  }

  function init() {
    populateAreaSelect($("topicAreaFilter"), "Todas las áreas");
    populateAreaSelect($("quizAreaSelect"), "Todas las áreas (Mixto)");
    populateAreaSelect($("browseAreaFilter"), "Todas las áreas");
    populateAreaSelect($("errorAreaFilter"), "Todas las áreas");
    populateAreaSelect($("atlasAreaFilter"), "Todas las áreas");
    populateAreaSelect($("ankiAreaFilter"), "Todas las áreas");
    populateAreaSelect($("mdAreaFilter"), "Todas las áreas");
    populateAreaSelect($("topicAreaInput"), null);
    populateAreaSelect($("newQArea"), null);

    applyTheme();
    bindEvents();
    renderDashboard();
    renderChecklist();
    renderQuizSetup();
    renderErrors();
    renderAtlas();
    renderExportsHub();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
