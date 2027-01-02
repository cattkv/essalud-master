// Exportación a Anki (CSV UTF-8), Obsidian (Markdown) e importación JSON/CSV
(function () {
  const LETTERS = ["A", "B", "C", "D", "E"];

  function csvEscape(value) {
    const str = String(value == null ? "" : value).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    return `"${str.replace(/"/g, '""')}"`;
  }

  function sanitizeTag(str) {
    return String(str || "General")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
  }

  function stripHtmlBreak(text) {
    return String(text || "").replace(/\n/g, "<br>");
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // continuar con fallback
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  // CSV para Anki: Pregunta | Respuesta correcta + explicación breve | Etiqueta del área
  function buildErrorsAnkiCsv(questions, errorsMap, areaFilter) {
    const qMap = new Map(questions.map((q) => [q.id, q]));
    const rows = [
      ["Pregunta", "Respuesta correcta + explicación breve", "Etiqueta del área"]
    ];

    let count = 0;
    Object.values(errorsMap || {}).forEach((rec) => {
      const q = qMap.get(rec.questionId);
      if (!q) return;
      if (areaFilter && areaFilter !== "ALL" && q.area !== areaFilter) return;

      const optionsText = q.options
        .map((opt, idx) => `${LETTERS[idx]}) ${opt}`)
        .join("<br>");
      const front = `${stripHtmlBreak(q.question)}<br><br>${optionsText}`;
      const hasKey = typeof q.correct === "number" && q.correct >= 0 && q.correct < q.options.length;
      const correctLetter = hasKey ? (LETTERS[q.correct] || "A") : "?";
      const back = hasKey
        ? `<b>Clave: ${correctLetter}) ${stripHtmlBreak(q.options[q.correct] || "")}</b><br><br>${stripHtmlBreak(q.explanation || "")}${q.source ? `<br><i>(${q.source})</i>` : ""}`
        : `<i>Clave pendiente de asignar en EsSalud Master.</i>${q.explanation ? `<br><br>${stripHtmlBreak(q.explanation)}` : ""}${q.source ? `<br><i>(${q.source})</i>` : ""}`;
      const tag = `EsSalud ${sanitizeTag(q.area)} ${sanitizeTag(q.topic)}`;

      rows.push([front, back, tag]);
      count += 1;
    });

    return {
      csv: "\uFEFF" + rows.map((r) => r.map(csvEscape).join(",")).join("\r\n"),
      count
    };
  }

  function buildTopicsAnkiCsv(topics, areaFilter) {
    const rows = [
      ["Pregunta", "Respuesta correcta + explicación breve", "Etiqueta del área"]
    ];

    const filtered = (topics || []).filter(
      (t) => !areaFilter || areaFilter === "ALL" || t.area === areaFilter
    );

    filtered.forEach((t) => {
      const front = `¿Cuál es la perla clave de alta rentabilidad sobre <b>${t.title}</b> (${t.area})?`;
      const back = `${stripHtmlBreak(t.pearl || "Completa tu perla clave en EsSalud Master.")}`;
      const tag = `EsSalud ${sanitizeTag(t.area)} Tema_${sanitizeTag(t.title)}`;
      rows.push([front, back, tag]);
    });

    return {
      csv: "\uFEFF" + rows.map((r) => r.map(csvEscape).join(",")).join("\r\n"),
      count: filtered.length
    };
  }

  function buildQuestionsAnkiCsv(questions, areaFilter) {
    const rows = [
      ["Pregunta", "Respuesta correcta + explicación breve", "Etiqueta del área"]
    ];
    const filtered = (questions || []).filter(
      (q) => !areaFilter || areaFilter === "ALL" || q.area === areaFilter
    );

    filtered.forEach((q) => {
      const optionsText = q.options
        .map((opt, idx) => `${LETTERS[idx]}) ${opt}`)
        .join("<br>");
      const front = `${stripHtmlBreak(q.question)}<br><br>${optionsText}`;
      const hasKey = typeof q.correct === "number" && q.correct >= 0 && q.correct < q.options.length;
      const correctLetter = hasKey ? (LETTERS[q.correct] || "A") : "?";
      const back = hasKey
        ? `<b>Clave: ${correctLetter}) ${stripHtmlBreak(q.options[q.correct] || "")}</b><br><br>${stripHtmlBreak(q.explanation || "")}${q.source ? `<br><i>(${q.source})</i>` : ""}`
        : `<i>Clave pendiente de asignar.</i>${q.explanation ? `<br><br>${stripHtmlBreak(q.explanation)}` : ""}`;
      const tag = `EsSalud ${sanitizeTag(q.area)} ${sanitizeTag(q.topic)}`;
      rows.push([front, back, tag]);
    });

    return {
      csv: "\uFEFF" + rows.map((r) => r.map(csvEscape).join(",")).join("\r\n"),
      count: filtered.length
    };
  }

  function statusLabel(status) {
    if (status === "dominado") return "Dominado";
    if (status === "en_repaso") return "En repaso";
    return "Sin iniciar";
  }

  function buildMarkdown({ scope, topics, questions, errorsMap, areaFilter }) {
    const today = window.EsSaludStorage ? window.EsSaludStorage.todayISO() : "";
    const lines = [
      `# EsSalud Master — Resumen de Estudio`,
      ``,
      `> **Fecha:** ${today} · **Filtro de área:** ${areaFilter === "ALL" || !areaFilter ? "Todas las áreas" : areaFilter}`,
      `> **Tags:** #essalud #internado #medicina-peru`,
      ``
    ];

    if (scope === "topics" || scope === "both") {
      lines.push(`## Temas de Alta Rentabilidad y Perlas Clave`, ``);
      const filteredTopics = (topics || []).filter(
        (t) => !areaFilter || areaFilter === "ALL" || t.area === areaFilter
      );
      const grouped = new Map();
      filteredTopics.forEach((t) => {
        if (!grouped.has(t.area)) grouped.set(t.area, []);
        grouped.get(t.area).push(t);
      });

      if (grouped.size === 0) {
        lines.push(`- _No hay temas para el filtro seleccionado._`, ``);
      } else {
        grouped.forEach((list, area) => {
          lines.push(`### ${area}`);
          list.forEach((t) => {
            const check = t.status === "dominado" ? "x" : " ";
            const meta = [statusLabel(t.status), t.priority];
            if (t.lastReview) meta.push(`repasado: ${t.lastReview}`);
            lines.push(`- [${check}] **${t.title}** _(${meta.join(" · ")})_`);
            if (t.pearl) {
              lines.push(`  - **Perla clave:** ${t.pearl}`);
            }
          });
          lines.push(``);
        });
      }
    }

    if (scope === "errors" || scope === "both") {
      lines.push(`## Cuaderno de Errores Pendientes`, ``);
      const qMap = new Map((questions || []).map((q) => [q.id, q]));
      const pending = Object.values(errorsMap || {})
        .filter((e) => e.status !== "mastered")
        .map((e) => ({ rec: e, q: qMap.get(e.questionId) }))
        .filter((item) => item.q && (!areaFilter || areaFilter === "ALL" || item.q.area === areaFilter));

      if (pending.length === 0) {
        lines.push(`- _No hay errores pendientes en este filtro._`, ``);
      } else {
        pending.forEach(({ rec, q }) => {
          const hasKey = typeof q.correct === "number" && q.correct >= 0 && q.correct < q.options.length;
          const letter = hasKey ? (LETTERS[q.correct] || "A") : "?";
          lines.push(`### [${q.area}] ${q.topic}`);
          lines.push(`- **Fecha de fallo:** ${rec.failedAt || "—"} · **Racha de aciertos:** ${rec.consecutiveCorrect || 0}/2${rec.difficult ? " · **Difícil**" : ""}`);
          lines.push(`- **Caso:** ${q.question}`);
          lines.push(`- **Respuesta correcta:** ${hasKey ? `${letter}) ${q.options[q.correct]}` : "Pendiente de asignar"}`);
          if (q.explanation) lines.push(`- **Explicación:** ${q.explanation}`);
          if (q.source) lines.push(`- **Fuente:** ${q.source}`);
          lines.push(``);
        });
      }
    }

    return lines.join("\n").trim() + "\n";
  }

  function buildTopicMarkdown(topic) {
    const check = topic.status === "dominado" ? "x" : " ";
    const lines = [
      `## [${topic.area}] ${topic.title}`,
      ``,
      `- [${check}] **Estado:** ${statusLabel(topic.status)} · **Rentabilidad:** ${topic.priority || "Alta"}${topic.lastReview ? ` · **Último repaso:** ${topic.lastReview}` : ""}`,
      `- **Perla clave:** ${topic.pearl || "—"}`,
      `- **Tags:** #essalud #${sanitizeTag(topic.area).toLowerCase()}`
    ];
    return lines.join("\n");
  }

  // Parser CSV robusto compatible con RFC-4180
  function parseCsv(text) {
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;
    const clean = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");

    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (inQuotes) {
        if (ch === '"') {
          if (clean[i + 1] === '"') {
            field += '"';
            i += 1;
          } else {
            inQuotes = false;
          }
        } else {
          field += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === ",") {
          row.push(field);
          field = "";
        } else if (ch === "\n") {
          row.push(field);
          if (row.some((cell) => cell.trim() !== "")) rows.push(row);
          row = [];
          field = "";
        } else {
          field += ch;
        }
      }
    }
    row.push(field);
    if (row.some((cell) => cell.trim() !== "")) rows.push(row);
    return rows;
  }

  function normalizeCorrect(val) {
    if (typeof val === "number" && val >= 0 && val <= 4) return val;
    const s = String(val ?? "").trim().toUpperCase();
    const idx = LETTERS.indexOf(s);
    if (idx !== -1) return idx;
    const n = parseInt(s, 10);
    if (!Number.isNaN(n) && n >= 0 && n <= 4) return n;
    return -1;
  }

  function normalizeArea(areaRaw, defaultAreas) {
    const clean = String(areaRaw || "").trim();
    if (!clean) return "";
    const low = clean.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const match = (defaultAreas || []).find((a) => {
      const al = a.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return al === low || al.includes(low) || low.includes(al);
    });
    return match || clean;
  }

  function normalizeQuestionObj(obj, idx, defaultAreas) {
    const area = normalizeArea(obj.area, defaultAreas);
    const topic = String(obj.topic || "General").trim();
    const question = String(obj.question || obj.stem || "").trim();
    const options = Array.isArray(obj.options)
      ? obj.options.map((o) => String(o || "").trim())
      : [obj.optionA, obj.optionB, obj.optionC, obj.optionD, obj.optionE].map((o) => String(o || "").trim());
    const correct = normalizeCorrect(obj.correct);
    const explanation = String(obj.explanation || "").trim();
    let distractors = [];
    if (Array.isArray(obj.distractors)) {
      distractors = obj.distractors.map((d) => String(d || "").trim()).filter(Boolean);
    } else if (typeof obj.distractors === "string" && obj.distractors.trim()) {
      distractors = obj.distractors
        .split(/\n|\|\|/)
        .map((d) => d.trim())
        .filter(Boolean);
    }
    const source = String(obj.source || "Banco personalizado").trim();

    if (!area) return { error: `Fila ${idx + 1}: falta el campo "area".` };
    if (!question) return { error: `Fila ${idx + 1}: falta el enunciado "question".` };
    if (options.length !== 5 || options.some((o) => !o)) {
      return { error: `Fila ${idx + 1}: se requieren exactamente 5 alternativas (A–E).` };
    }
    if (correct === -1) {
      return { error: `Fila ${idx + 1}: "correct" debe ser A–E o 0–4.` };
    }
    if (!explanation) {
      return { error: `Fila ${idx + 1}: falta la explicación.` };
    }

    return {
      question: {
        id: `q-custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${idx}`,
        area,
        topic,
        question,
        options,
        correct,
        explanation,
        distractors,
        source,
        custom: true
      }
    };
  }

  function parseImportedQuestions(rawText, defaultAreas) {
    const trimmed = String(rawText || "").trim();
    if (!trimmed) return { valid: [], errors: ["El contenido está vacío."] };

    const valid = [];
    const errors = [];

    if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
      try {
        const parsed = JSON.parse(trimmed);
        const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed.questions) ? parsed.questions : [parsed];
        list.forEach((item, idx) => {
          const res = normalizeQuestionObj(item, idx, defaultAreas);
          if (res.question) valid.push(res.question);
          else errors.push(res.error);
        });
      } catch (e) {
        return { valid: [], errors: [`JSON inválido: ${e.message}`] };
      }
    } else {
      const rows = parseCsv(trimmed);
      if (rows.length < 2) {
        return { valid: [], errors: ["El CSV debe incluir encabezado y al menos una fila de pregunta."] };
      }
      const headers = rows[0].map((h) => h.trim().toLowerCase());
      rows.slice(1).forEach((cols, rIdx) => {
        const obj = {};
        headers.forEach((h, cIdx) => {
          obj[h] = cols[cIdx] ?? "";
        });
        const mapped = {
          area: obj.area,
          topic: obj.topic || obj.tema,
          question: obj.question || obj.pregunta,
          optionA: obj.optiona || obj.a || obj["alternativa a"],
          optionB: obj.optionb || obj.b || obj["alternativa b"],
          optionC: obj.optionc || obj.c || obj["alternativa c"],
          optionD: obj.optiond || obj.d || obj["alternativa d"],
          optionE: obj.optione || obj.e || obj["alternativa e"],
          correct: obj.correct || obj.clave || obj.respuesta,
          explanation: obj.explanation || obj.explicacion,
          distractors: obj.distractors || obj.distractores || "",
          source: obj.source || obj.fuente || "CSV Importado"
        };
        const res = normalizeQuestionObj(mapped, rIdx, defaultAreas);
        if (res.question) valid.push(res.question);
        else errors.push(res.error);
      });
    }

    return { valid, errors };
  }

  function buildAtlasItemMarkdown(type, item) {
    const tag = `#essalud #${sanitizeTag(item.area).toLowerCase()}`;
    if (type === "schemes") {
      const lines = [`## [Esquema · ${item.area}] ${item.title}`, ``];
      (item.steps || []).forEach((st, i) => {
        lines.push(`${i + 1}. **${st.label} — ${st.title}:** ${st.detail}`);
      });
      if (item.pearl) lines.push(``, `> **Perla:** ${item.pearl}`);
      lines.push(``, `Tags: ${tag} #esquema`);
      return lines.join("\n");
    }
    if (type === "tables") {
      const hdr = `| ${(item.headers || []).join(" | ")} |`;
      const sep = `| ${(item.headers || []).map(() => "---").join(" | ")} |`;
      const rows = (item.rows || []).map((r) => `| ${r.join(" | ")} |`);
      return [`## [Cuadro · ${item.area}] ${item.title}`, ``, hdr, sep, ...rows, ``, `Tags: ${tag} #cuadro`].join("\n");
    }
    if (type === "summaries") {
      const bullets = (item.bullets || []).map((b) => `- ${b}`);
      return [`## [Resumen · ${item.area}] ${item.title}`, ``, ...bullets, ``, `Tags: ${tag} #resumen`].join("\n");
    }
    if (type === "mnemonics") {
      const items = (item.expansion || []).map(([k, v]) => `- **${k}:** ${v}`);
      return [`## [Nemotecnia · ${item.area}] ${item.acronym}`, ``, ...items, ``, `> ${item.hook || ""}`, ``, `Tags: ${tag} #nemotecnia`].join("\n");
    }
    return "";
  }

  window.EsSaludExports = {
    LETTERS,
    downloadFile,
    copyText,
    buildErrorsAnkiCsv,
    buildTopicsAnkiCsv,
    buildQuestionsAnkiCsv,
    buildMarkdown,
    buildTopicMarkdown,
    buildAtlasItemMarkdown,
    parseCsv,
    parseImportedQuestions
  };
})();
