// Capa de persistencia local (localStorage) para EsSalud Master
(function () {
  const STORAGE_KEY = "essalud_master_state_v1";

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function addDaysISO(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function diffDays(dateA, dateB) {
    const a = new Date(dateA + "T00:00:00");
    const b = new Date(dateB + "T00:00:00");
    return Math.round((b - a) / 86400000);
  }

  function createEmptyByArea() {
    const map = {};
    (window.ESSALUD_AREAS || []).forEach((area) => {
      map[area] = { answered: 0, correct: 0 };
    });
    return map;
  }

  function createDefaultTopics() {
    return (window.ESSALUD_DEFAULT_TOPICS || []).map((t) => ({
      ...t,
      status: "sin_iniciar",
      pearl: t.pearl || "",
      lastReview: "",
      custom: false
    }));
  }

  function createDefaultState() {
    return {
      version: 1,
      theme: "light",
      examDate: addDaysISO(90),
      topics: createDefaultTopics(),
      customQuestions: [],
      stats: {
        totalAnswered: 0,
        totalCorrect: 0,
        byArea: createEmptyByArea(),
        answeredIds: []
      },
      streak: {
        current: 0,
        best: 0,
        lastStudyDate: ""
      },
      errors: {},
      userKeys: {},
      sessions: []
    };
  }

  function mergeWithDefaults(parsed) {
    const base = createDefaultState();
    if (!parsed || typeof parsed !== "object") return base;

    const existingTopicsMap = new Map();
    if (Array.isArray(parsed.topics)) {
      parsed.topics.forEach((t) => {
        if (t && t.id) existingTopicsMap.set(t.id, t);
      });
    }

    const mergedTopics = createDefaultTopics().map((def) => {
      const saved = existingTopicsMap.get(def.id);
      if (!saved) return def;
      existingTopicsMap.delete(def.id);
      return {
        ...def,
        status: ["sin_iniciar", "en_repaso", "dominado"].includes(saved.status) ? saved.status : "sin_iniciar",
        pearl: typeof saved.pearl === "string" ? saved.pearl : def.pearl,
        lastReview: typeof saved.lastReview === "string" ? saved.lastReview : ""
      };
    });

    // Conservar temas personalizados creados por la estudiante
    existingTopicsMap.forEach((customTopic) => {
      if (customTopic && customTopic.title && customTopic.area) {
        mergedTopics.push({
          id: customTopic.id,
          area: customTopic.area,
          title: customTopic.title,
          priority: customTopic.priority || "Alta",
          pearl: customTopic.pearl || "",
          status: ["sin_iniciar", "en_repaso", "dominado"].includes(customTopic.status) ? customTopic.status : "sin_iniciar",
          lastReview: customTopic.lastReview || "",
          custom: true
        });
      }
    });

    const byArea = createEmptyByArea();
    if (parsed.stats && parsed.stats.byArea) {
      Object.keys(byArea).forEach((area) => {
        const entry = parsed.stats.byArea[area];
        if (entry && typeof entry === "object") {
          byArea[area] = {
            answered: Number(entry.answered) || 0,
            correct: Number(entry.correct) || 0
          };
        }
      });
    }

    return {
      version: 1,
      theme: parsed.theme === "dark" ? "dark" : "light",
      examDate: typeof parsed.examDate === "string" ? parsed.examDate : base.examDate,
      topics: mergedTopics,
      customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
      stats: {
        totalAnswered: Number(parsed.stats?.totalAnswered) || 0,
        totalCorrect: Number(parsed.stats?.totalCorrect) || 0,
        byArea,
        answeredIds: Array.isArray(parsed.stats?.answeredIds) ? parsed.stats.answeredIds : []
      },
      streak: {
        current: Number(parsed.streak?.current) || 0,
        best: Number(parsed.streak?.best) || 0,
        lastStudyDate: typeof parsed.streak?.lastStudyDate === "string" ? parsed.streak.lastStudyDate : ""
      },
      errors: parsed.errors && typeof parsed.errors === "object" ? parsed.errors : {},
      userKeys: parsed.userKeys && typeof parsed.userKeys === "object" ? parsed.userKeys : {},
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions.slice(0, 30) : []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return mergeWithDefaults(JSON.parse(raw));
    } catch (e) {
      console.warn("No se pudo leer localStorage, usando estado inicial:", e);
      return createDefaultState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      console.warn("No se pudo guardar en localStorage:", e);
      return false;
    }
  }

  function touchStreak(state) {
    const today = todayISO();
    const last = state.streak.lastStudyDate;
    if (last === today) return;
    if (!last) {
      state.streak.current = 1;
    } else {
      const delta = diffDays(last, today);
      if (delta === 1) {
        state.streak.current += 1;
      } else if (delta > 1) {
        state.streak.current = 1;
      }
    }
    state.streak.lastStudyDate = today;
    if (state.streak.current > state.streak.best) {
      state.streak.best = state.streak.current;
    }
  }

  function getActiveStreak(state) {
    const last = state.streak.lastStudyDate;
    if (!last) return 0;
    const delta = diffDays(last, todayISO());
    return delta <= 1 ? state.streak.current : 0;
  }

  function getAllQuestions(state) {
    const userKeys = (state && state.userKeys) || {};
    const combined = [
      ...(window.ESSALUD_DEFAULT_QUESTIONS || []),
      ...(window.ESSALUD_QXMEDIC_QUESTIONS || []),
      ...(state.customQuestions || [])
    ];
    return combined.map((q) => {
      const uk = userKeys[q.id];
      if (!uk) return q;
      return {
        ...q,
        correct: typeof uk.correct === "number" ? uk.correct : q.correct,
        explanation: uk.explanation ? uk.explanation : q.explanation,
        userAssignedKey: true
      };
    });
  }

  function saveUserKey(state, questionId, correctIdx, explanation) {
    if (!state.userKeys) state.userKeys = {};
    state.userKeys[questionId] = {
      correct: correctIdx,
      explanation: String(explanation || "").trim(),
      updatedAt: todayISO()
    };
    touchStreak(state);
  }

  function recordAnswer(state, question, isCorrect) {
    const today = todayISO();
    if (!state.stats.answeredIds.includes(question.id)) {
      state.stats.answeredIds.push(question.id);
    }

    // Si la pregunta aún no tiene clave verificada/asignada, no distorsionar el % de acierto
    if (question.correct === null || question.correct === undefined || isCorrect === null) {
      touchStreak(state);
      return;
    }

    state.stats.totalAnswered += 1;
    if (isCorrect) state.stats.totalCorrect += 1;

    if (!state.stats.byArea[question.area]) {
      state.stats.byArea[question.area] = { answered: 0, correct: 0 };
    }
    state.stats.byArea[question.area].answered += 1;
    if (isCorrect) state.stats.byArea[question.area].correct += 1;

    const existing = state.errors[question.id];
    if (!isCorrect) {
      state.errors[question.id] = {
        questionId: question.id,
        failedAt: existing?.failedAt || today,
        lastFailedAt: today,
        lastAttemptAt: today,
        consecutiveCorrect: 0,
        status: "pending",
        difficult: Boolean(existing?.difficult),
        timesFailed: (existing?.timesFailed || 0) + 1
      };
    } else if (existing) {
      existing.lastAttemptAt = today;
      if (existing.status === "pending") {
        existing.consecutiveCorrect = (existing.consecutiveCorrect || 0) + 1;
        if (existing.consecutiveCorrect >= 2) {
          existing.status = "mastered";
        }
      }
    }

    touchStreak(state);
  }

  function toggleDifficult(state, questionId) {
    const today = todayISO();
    const existing = state.errors[questionId];
    if (existing) {
      existing.difficult = !existing.difficult;
      if (existing.difficult) {
        existing.status = "pending";
        existing.consecutiveCorrect = 0;
        if (!existing.failedAt) existing.failedAt = today;
        existing.lastAttemptAt = today;
      } else if ((existing.timesFailed || 0) === 0) {
        delete state.errors[questionId];
        return false;
      }
      return existing.difficult;
    }

    state.errors[questionId] = {
      questionId,
      failedAt: today,
      lastFailedAt: "",
      lastAttemptAt: today,
      consecutiveCorrect: 0,
      status: "pending",
      difficult: true,
      timesFailed: 0
    };
    return true;
  }

  window.EsSaludStorage = {
    STORAGE_KEY,
    todayISO,
    addDaysISO,
    diffDays,
    createDefaultState,
    mergeWithDefaults,
    loadState,
    saveState,
    touchStreak,
    getActiveStreak,
    getAllQuestions,
    saveUserKey,
    recordAnswer,
    toggleDifficult
  };
})();
