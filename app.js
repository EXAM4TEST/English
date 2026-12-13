(() => {
  const EXAMS = window.GSAT_EXAMS_DATA || [];
  const ANALYSIS = window.GSAT_ANALYSIS_DATA || {};

  const STORAGE_SCORES = "gsat_eng_scores_v1";
  const STORAGE_MISTAKES = "gsat_eng_mistakes_v1";
  const STORAGE_THEME = "gsat_eng_theme_v1";

  const state = {
    view: "overview",
    selectedExamId: "115", // "115".."106" or "random25"
    examMode: "exam", // "exam" | "practice"
    submitted: false,
    answers: {}, // key -> string (choice/text) or array (multi)
    flags: {}, // key -> true
    nonChoice: { trans1: "", trans2: "", essay: "" },
    timerSeconds: 100 * 60,
    timerRunning: false,
    timerHandle: null,
    activeCustomExam: null,
    activeClozeBlank: null,
    analysisTab: "grammar",
    analysisQuery: "",
    lexiconTab: "repeated",
    lexiconQuery: "",
    blindMode: false,
    quiz: null,
  };

  // --- UTILS ---
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  function getExamById(id) {
    if (id === "random25") {
      if (!state.activeCustomExam) state.activeCustomExam = buildRandomMockExam();
      return state.activeCustomExam;
    }
    return EXAMS.find((e) => String(e.year) === String(id)) || EXAMS[0];
  }

  function buildRandomMockExam() {
    // Assemble a balanced 25-question drill: 10 Vocab + 1 Cloze (5 Qs) + 1 Fill-In (10 Qs)
    const allVocab = [];
    EXAMS.forEach((ex) => {
      ex.vocab.forEach((q) => {
        allVocab.push({ ...q, originYear: ex.year });
      });
    });
    const pickedVocab = shuffle(allVocab)
      .slice(0, 10)
      .map((q, idx) => ({
        ...q,
        num: idx + 1,
        stem: `[${q.originYear}學測] ${q.stem}`,
      }));

    const clozePool = [];
    EXAMS.forEach((ex) => {
      ex.cloze.forEach((cg) => clozePool.push({ year: ex.year, cg }));
    });
    const pickedCloze = shuffle(clozePool)[0];
    const clozeGroup = {
      range: "11-15",
      paragraphs: pickedCloze.cg.paragraphs.map((p) => {
        let out = p;
        pickedCloze.cg.questions.forEach((q, idx) => {
          out = out.replace(new RegExp(`__${q.num}__`, "g"), `__${11 + idx}__`);
        });
        return out;
      }),
      questions: pickedCloze.cg.questions.map((q, idx) => ({
        ...q,
        num: 11 + idx,
        origin: `${pickedCloze.year}學測 Q${q.num}`,
      })),
    };

    const fillPool = EXAMS.filter((e) => e.fillIn);
    const pickedFill = shuffle(fillPool)[0];
    const fillIn = {
      range: "16-25",
      paragraphs: pickedFill.fillIn.paragraphs.map((p) => {
        let out = p;
        pickedFill.fillIn.questions.forEach((q, idx) => {
          out = out.replace(new RegExp(`__${q.num}__`, "g"), `__${16 + idx}__`);
        });
        return out;
      }),
      wordBank: pickedFill.fillIn.wordBank,
      questions: pickedFill.fillIn.questions.map((q, idx) => ({
        ...q,
        num: 16 + idx,
        origin: `${pickedFill.year}學測 Q${q.num}`,
      })),
    };

    return {
      year: "歷屆精選 25 題特訓",
      isCustom: true,
      curriculum: "跨年度隨機混合",
      timeMinutes: 30,
      vocab: pickedVocab,
      cloze: [clozeGroup],
      fillIn,
      discourse: null,
      reading: [],
      mixed: null,
      translations: shuffle(EXAMS)[0].translations,
      essay: null,
    };
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // --- NAVIGATION & THEME ---
  function setView(viewName) {
    state.view = viewName;
    $$(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === viewName));
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${viewName}`));
    if (viewName === "overview") renderOverview();
    if (viewName === "exam") renderExamView();
    if (viewName === "analysis") renderAnalysisView();
    if (viewName === "lexicon") renderLexiconView();
    if (viewName === "mistakes") renderMistakesView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === "dark") document.body.classList.add("dark");
    updateThemeIcon();
    $("#themeToggle").addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem(STORAGE_THEME, document.body.classList.contains("dark") ? "dark" : "light");
      updateThemeIcon();
    });
  }

  function updateThemeIcon() {
    $("#themeToggle").textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  }

  function updateMistakeBadge() {
    const list = loadJSON(STORAGE_MISTAKES, []);
    $("#mistakeBadge").textContent = list.length;
  }

  // --- OVERVIEW VIEW ---
  function renderOverview() {
    const m = ANALYSIS.meta || {};
    const scores = loadJSON(STORAGE_SCORES, {});
    const mistakes = loadJSON(STORAGE_MISTAKES, []);

    const stats = [
      { num: `${EXAMS.length} 年`, label: "106–115 完整官方試卷" },
      { num: `${m.totalVocabQs + m.totalClozeQs + m.totalFillInQs + m.totalDiscourseQs + m.totalReadingQs} 題`, label: "選擇題總題數（含詳解對照）" },
      { num: `${ANALYSIS.grammarConcepts.length + ANALYSIS.sentencePatterns.length} 項`, label: "高頻文法與核心句型解析" },
      { num: `${mistakes.length} 題`, label: "目前錯題本待複習題數" },
    ];
    $("#heroStatsGrid").innerHTML = stats
      .map(
        (s) => `<div class="stat-tile"><div class="stat-num">${escHtml(s.num)}</div><div class="stat-label">${escHtml(s.label)}</div></div>`
      )
      .join("");

    // Frequency chart: top phrases + top words
    const chartItems = [
      { label: "according to (片語)", count: 35, years: 10 },
      { label: "such as (片語)", count: 32, years: 10 },
      { label: "due to / because of (因果)", count: 25, years: 9 },
      { label: "分詞構句與後位修飾 (文法)", count: 18, years: 9 },
      { label: "轉折邏輯詞 (however/despite)", count: 25, years: 10 },
      { label: "unique / uniqueness (單字)", count: 16, years: 8 },
      { label: "environment (單字)", count: 15, years: 9 },
      { label: "時態與完成式 (文法)", count: 14, years: 9 },
    ];
    const maxCount = Math.max(...chartItems.map((c) => c.count));
    $("#freqChartBox").innerHTML = chartItems
      .map((item) => {
        const pct = Math.round((item.count / maxCount) * 100);
        return `
          <div class="freq-row">
            <div class="freq-label" title="${escHtml(item.label)}">${escHtml(item.label)}</div>
            <div class="freq-track"><div class="freq-fill" style="width:${pct}%"></div></div>
            <div class="freq-val">${item.years} 年 / ${item.count} 次</div>
          </div>
        `;
      })
      .join("");

    // Year cards
    $("#yearQuickGrid").innerHTML = EXAMS.map((ex) => {
      const rec = scores[String(ex.year)];
      const totalChoice =
        ex.vocab.length +
        ex.cloze.reduce((s, g) => s + g.questions.length, 0) +
        (ex.fillIn ? ex.fillIn.questions.length : 0) +
        (ex.discourse ? ex.discourse.questions.length * 2 : 0) +
        ex.reading.reduce((s, g) => s + g.questions.length * 2, 0) +
        (ex.mixed ? 10 : 0);
      return `
        <div class="year-card" data-open-year="${ex.year}">
          <div class="year-card-top">
            <span class="year-big">${ex.year} 學年度</span>
            <span class="year-badge">${escHtml(ex.curriculum)}</span>
          </div>
          <div class="year-meta">選擇${ex.mixed ? "＋混合" : ""}滿分 ${totalChoice} 分｜中譯英＋作文 28 分</div>
          <div class="year-score">${rec ? `上次實戰成績：${rec.score} / ${rec.maxScore} 分 (${rec.date})` : "尚未作答 — 點擊進入考場"}</div>
        </div>
      `;
    }).join("");

    $$("[data-open-year]").forEach((card) => {
      card.addEventListener("click", () => {
        startExam(card.dataset.openYear);
      });
    });
  }

  // --- EXAM ENGINE ---
  function populateYearSelect() {
    const sel = $("#examYearSelect");
    sel.innerHTML =
      EXAMS.map((e) => `<option value="${e.year}">${e.year} 學年度學測英文（${e.curriculum}）</option>`).join("") +
      `<option value="random25">★ 歷屆精選隨機 25 題特訓</option>`;
    sel.value = state.selectedExamId;
  }

  function startExam(examId) {
    state.selectedExamId = String(examId);
    if (examId === "random25") state.activeCustomExam = buildRandomMockExam();
    state.answers = {};
    state.flags = {};
    state.nonChoice = { trans1: "", trans2: "", essay: "" };
    state.submitted = false;
    state.activeClozeBlank = null;
    const exam = getExamById(state.selectedExamId);
    resetTimer((exam.timeMinutes || 100) * 60, true);
    $("#examYearSelect").value = state.selectedExamId;
    setView("exam");
  }

  function resetTimer(seconds, autoStart = false) {
    if (state.timerHandle) clearInterval(state.timerHandle);
    state.timerSeconds = seconds;
    state.timerRunning = false;
    renderTimerText();
    $("#timerToggleBtn").textContent = "開始";
    if (autoStart) toggleTimer(true);
  }

  function toggleTimer(forceStart = null) {
    const shouldRun = forceStart !== null ? forceStart : !state.timerRunning;
    if (state.timerHandle) clearInterval(state.timerHandle);
    state.timerRunning = shouldRun;
    $("#timerToggleBtn").textContent = shouldRun ? "暫停" : "繼續";
    if (shouldRun) {
      state.timerHandle = setInterval(() => {
        if (state.timerSeconds > 0) {
          state.timerSeconds--;
          renderTimerText();
        } else {
          clearInterval(state.timerHandle);
          state.timerRunning = false;
          $("#timerToggleBtn").textContent = "時間到";
        }
      }, 1000);
    }
  }

  function renderTimerText() {
    const m = Math.floor(state.timerSeconds / 60);
    const s = state.timerSeconds % 60;
    $("#timerText").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function formatPassageWithBlanks(text) {
    let html = escHtml(text);
    html = html.replace(/__(\d+[AB]?)__/g, (_, qid) => {
      const val = state.answers[qid];
      const filled = val && String(val).trim().length > 0;
      return `<button type="button" class="blank-pill ${filled ? "filled" : ""}" data-jump-q="${qid}">[${qid}]${filled ? ` ${escHtml(val)}` : ""}</button>`;
    });
    return html;
  }

  function renderOptionContent(val) {
    const m = String(val || "").match(/^\[IMG:([^\]]+)\]$/);
    if (m) {
      return `<img class="opt-img" src="${escHtml(m[1])}" alt="選項圖片" />`;
    }
    return `<span>${escHtml(val)}</span>`;
  }

  function getQuestionPoints(exam, qid) {
    const num = Number(qid);
    if (exam.vocab.some((v) => String(v.num) === String(qid))) return 1;
    if (exam.cloze.some((cg) => cg.questions.some((q) => String(q.num) === String(qid)))) return 1;
    if (exam.fillIn && exam.fillIn.questions.some((q) => String(q.num) === String(qid))) return 1;
    if (exam.discourse && exam.discourse.questions.some((q) => String(q.num) === String(qid))) return 2;
    if (exam.reading.some((rg) => rg.questions.some((q) => String(q.num) === String(qid)))) return 2;
    if (exam.mixed) {
      const mq = exam.mixed.questions.find((q) => q.id === String(qid) || (q.blanks && q.blanks.includes(String(qid))));
      if (mq) return mq.type === "multi" ? 4 : 2;
    }
    return isNaN(num) ? 2 : 1;
  }

  function getQuestionList(exam) {
    const list = [];
    exam.vocab.forEach((q) => list.push({ id: String(q.num), type: "choice", answer: q.answer, pts: 1, label: q.num, section: "詞彙題", item: q }));
    exam.cloze.forEach((cg) =>
      cg.questions.forEach((q) => list.push({ id: String(q.num), type: "choice", answer: q.answer, pts: 1, label: q.num, section: "綜合測驗", item: q }))
    );
    if (exam.fillIn) {
      exam.fillIn.questions.forEach((q) =>
        list.push({ id: String(q.num), type: "fillin", answer: q.answer, pts: 1, label: q.num, section: "文意選填", item: q })
      );
    }
    if (exam.discourse) {
      exam.discourse.questions.forEach((q) =>
        list.push({ id: String(q.num), type: "discourse", answer: q.answer, pts: 2, label: q.num, section: "篇章結構", item: q })
      );
    }
    exam.reading.forEach((rg) =>
      rg.questions.forEach((q) => list.push({ id: String(q.num), type: "choice", answer: q.answer, pts: 2, label: q.num, section: "閱讀測驗", item: q }))
    );
    if (exam.mixed) {
      exam.mixed.questions.forEach((mq) => {
        if (mq.type === "dual_fill") {
          mq.blanks.forEach((bId) => {
            list.push({ id: bId, type: "text", answer: mq.answers[bId], pts: 2, label: bId, section: "混合題" });
          });
        } else if (mq.type === "multi") {
          list.push({ id: mq.id, type: "multi", answer: mq.answer, totalOpts: Object.keys(mq.choices).length, pts: 4, label: mq.id, section: "混合題" });
        } else if (mq.type === "short") {
          list.push({ id: mq.id, type: "text", answer: mq.answers, pts: 2, label: mq.id, section: "混合題" });
        }
      });
    }
    return list;
  }

  function scoreQuestion(qMeta, userVal) {
    if (qMeta.type === "choice" || qMeta.type === "fillin" || qMeta.type === "discourse") {
      if (!userVal) return { answered: false, earned: 0, max: qMeta.pts, correct: false };
      const ok = String(userVal).toUpperCase() === String(qMeta.answer).toUpperCase();
      return { answered: true, earned: ok ? qMeta.pts : 0, max: qMeta.pts, correct: ok };
    }
    if (qMeta.type === "text") {
      const cleaned = String(userVal || "").trim().toLowerCase().replace(/[.!?]+$/, "");
      if (!cleaned) return { answered: false, earned: 0, max: qMeta.pts, correct: false };
      const validList = (Array.isArray(qMeta.answer) ? qMeta.answer : [qMeta.answer]).map((s) =>
        String(s).trim().toLowerCase().replace(/[.!?]+$/, "")
      );
      const ok = validList.includes(cleaned);
      return { answered: true, earned: ok ? qMeta.pts : 0, max: qMeta.pts, correct: ok };
    }
    if (qMeta.type === "multi") {
      const picked = Array.isArray(userVal) ? userVal.slice().sort().join("") : "";
      if (!picked) return { answered: false, earned: 0, max: qMeta.pts, correct: false };
      const target = String(qMeta.answer).split("").sort().join("");
      const allKeys = Object.keys(
        getExamById(state.selectedExamId).mixed.questions.find((q) => q.id === qMeta.id).choices
      );
      let k = 0;
      allKeys.forEach((ch) => {
        const inUser = picked.includes(ch);
        const inAns = target.includes(ch);
        if (inUser !== inAns) k++;
      });
      const n = qMeta.totalOpts;
      const earned = Math.max(0, Number(((qMeta.pts * (n - 2 * k)) / n).toFixed(2)));
      return { answered: true, earned, max: qMeta.pts, correct: picked === target };
    }
    return { answered: false, earned: 0, max: 0, correct: false };
  }

  function renderExamView() {
    const exam = getExamById(state.selectedExamId);
    const paper = $("#examPaper");
    const showAns = state.submitted;
    const isPractice = state.examMode === "practice";

    $("#submitExamBtn").classList.toggle("hidden", state.submitted);
    $("#retakeExamBtn").classList.toggle("hidden", !state.submitted);

    let html = "";

    // 1. Vocab
    html += `<div class="exam-section" id="sec-vocab">
      <div class="sec-heading"><h3>一、詞彙題</h3><span>共 ${exam.vocab.length} 題，每題 1 分</span></div>`;
    exam.vocab.forEach((q) => {
      const qid = String(q.num);
      const res = scoreQuestion({ id: qid, type: "choice", answer: q.answer, pts: 1 }, state.answers[qid]);
      const reveal = showAns || (isPractice && res.answered);
      const cls = reveal ? (res.correct ? "is-correct" : "is-wrong") : "";
      html += `
        <div class="q-item ${cls}" id="q-box-${qid}">
          <div class="q-header">
            <div class="q-stem"><span class="q-num">${qid}</span>${escHtml(q.stem)}</div>
            <button type="button" class="flag-btn ${state.flags[qid] ? "flagged" : ""}" data-flag="${qid}">🚩 標記</button>
          </div>
          <div class="opts-grid">
            ${["A", "B", "C", "D"]
              .map((k) => {
                const picked = state.answers[qid] === k;
                let optCls = picked ? "selected" : "";
                if (reveal) {
                  if (k === q.answer) optCls = "opt-correct";
                  else if (picked && k !== q.answer) optCls = "opt-wrong";
                }
                return `<button type="button" class="opt-btn ${optCls}" data-q="${qid}" data-opt="${k}"><span class="opt-key">(${k})</span><span>${escHtml(q.options[k] || "")}</span></button>`;
              })
              .join("")}
          </div>
          ${reveal ? `<div class="q-feedback">官方解答：(${q.answer}) ${escHtml(q.options[q.answer])}</div>` : ""}
        </div>`;
    });
    html += `</div>`;

    // 2. Cloze
    html += `<div class="exam-section" id="sec-cloze">
      <div class="sec-heading"><h3>二、綜合測驗（克漏字）</h3><span>共 ${exam.cloze.length} 篇 ${exam.cloze.reduce((s, g) => s + g.questions.length, 0)} 題，每題 1 分</span></div>`;
    exam.cloze.forEach((cg) => {
      html += `<div class="split-group">
        <div class="passage-box">
          <div style="font-size:12px;font-weight:700;color:var(--primary);margin-bottom:8px;">第 ${escHtml(cg.range)} 題組</div>
          ${cg.paragraphs.map((p) => `<p>${formatPassageWithBlanks(p)}</p>`).join("")}
        </div>
        <div>`;
      cg.questions.forEach((q) => {
        const qid = String(q.num);
        const res = scoreQuestion({ id: qid, type: "choice", answer: q.answer, pts: 1 }, state.answers[qid]);
        const reveal = showAns || (isPractice && res.answered);
        const cls = reveal ? (res.correct ? "is-correct" : "is-wrong") : "";
        html += `
          <div class="q-item ${cls}" id="q-box-${qid}">
            <div class="q-header">
              <div class="q-stem"><span class="q-num">${qid}</span>${q.origin ? `<small style="color:var(--ink-muted)">(${escHtml(q.origin)})</small>` : "請選出最適當選項"}</div>
              <button type="button" class="flag-btn ${state.flags[qid] ? "flagged" : ""}" data-flag="${qid}">🚩</button>
            </div>
            <div class="opts-grid">
              ${["A", "B", "C", "D"]
                .map((k) => {
                  const picked = state.answers[qid] === k;
                  let optCls = picked ? "selected" : "";
                  if (reveal) {
                    if (k === q.answer) optCls = "opt-correct";
                    else if (picked && k !== q.answer) optCls = "opt-wrong";
                  }
                  return `<button type="button" class="opt-btn ${optCls}" data-q="${qid}" data-opt="${k}"><span class="opt-key">(${k})</span><span>${escHtml(q.options[k] || "")}</span></button>`;
                })
                .join("")}
            </div>
            ${reveal ? `<div class="q-feedback">官方解答：(${q.answer}) ${escHtml(q.options[q.answer])}</div>` : ""}
          </div>`;
      });
      html += `</div></div>`;
    });
    html += `</div>`;

    // 3. Fill-in (文意選填)
    if (exam.fillIn) {
      const fi = exam.fillIn;
      const usedOpts = new Set(fi.questions.map((q) => state.answers[String(q.num)]).filter(Boolean));
      html += `<div class="exam-section" id="sec-fillin">
        <div class="sec-heading"><h3>三、文意選填</h3><span>第 ${escHtml(fi.range)} 題，共 10 題，每題 1 分</span></div>
        <div class="word-bank">
          ${Object.keys(fi.wordBank)
            .sort()
            .map((k) => `<span class="bank-chip ${usedOpts.has(k) ? "used" : ""}"><strong>(${k})</strong> ${escHtml(fi.wordBank[k])}</span>`)
            .join("")}
        </div>
        <div class="split-group">
          <div class="passage-box">${fi.paragraphs.map((p) => `<p>${formatPassageWithBlanks(p)}</p>`).join("")}</div>
          <div>`;
      fi.questions.forEach((q) => {
        const qid = String(q.num);
        const res = scoreQuestion({ id: qid, type: "fillin", answer: q.answer, pts: 1 }, state.answers[qid]);
        const reveal = showAns || (isPractice && res.answered);
        const cls = reveal ? (res.correct ? "is-correct" : "is-wrong") : "";
        html += `
          <div class="q-item ${cls}" id="q-box-${qid}" style="padding:10px 12px;margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div><span class="q-num">${qid}</span></div>
              <select class="mixed-input" style="width:185px;" data-select-q="${qid}">
                <option value="">-- 請選擇 (A)-(J) --</option>
                ${Object.keys(fi.wordBank)
                  .sort()
                  .map((k) => `<option value="${k}" ${state.answers[qid] === k ? "selected" : ""}>(${k}) ${escHtml(fi.wordBank[k])}</option>`)
                  .join("")}
              </select>
              <button type="button" class="flag-btn ${state.flags[qid] ? "flagged" : ""}" data-flag="${qid}">🚩</button>
            </div>
            ${reveal ? `<div class="q-feedback">官方解答：(${q.answer}) ${escHtml(fi.wordBank[q.answer])}</div>` : ""}
          </div>`;
      });
      html += `</div></div></div>`;
    }

    // 4. Discourse (篇章結構)
    if (exam.discourse) {
      const dc = exam.discourse;
      const optsKeys = Object.keys(dc.options).sort();
      html += `<div class="exam-section" id="sec-discourse">
        <div class="sec-heading"><h3>四、篇章結構</h3><span>第 ${escHtml(dc.range)} 題，每題 2 分（${optsKeys.length} 選 4）</span></div>
        <div class="passage-box">${dc.paragraphs.map((p) => `<p>${formatPassageWithBlanks(p)}</p>`).join("")}</div>
        <div class="card" style="background:var(--surface-alt);margin-bottom:16px;padding:14px 16px;">
          <div style="font-weight:700;margin-bottom:8px;">句型選項清單：</div>
          ${optsKeys.map((k) => `<div style="margin-bottom:6px;font-family:var(--font-serif);"><strong>(${k})</strong> ${escHtml(dc.options[k])}</div>`).join("")}
        </div>
        <div class="opts-grid">`;
      dc.questions.forEach((q) => {
        const qid = String(q.num);
        const res = scoreQuestion({ id: qid, type: "discourse", answer: q.answer, pts: 2 }, state.answers[qid]);
        const reveal = showAns || (isPractice && res.answered);
        const cls = reveal ? (res.correct ? "is-correct" : "is-wrong") : "";
        html += `
          <div class="q-item ${cls}" id="q-box-${qid}" style="margin-bottom:0;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <div><span class="q-num">${qid}</span></div>
              <select class="mixed-input" data-select-q="${qid}">
                <option value="">-- 選擇選項 --</option>
                ${optsKeys.map((k) => `<option value="${k}" ${state.answers[qid] === k ? "selected" : ""}>選項 (${k})</option>`).join("")}
              </select>
              <button type="button" class="flag-btn ${state.flags[qid] ? "flagged" : ""}" data-flag="${qid}">🚩</button>
            </div>
            ${reveal ? `<div class="q-feedback">官方解答：(${q.answer})</div>` : ""}
          </div>`;
      });
      html += `</div></div>`;
    }

    // 5. Reading
    if (exam.reading && exam.reading.length) {
      html += `<div class="exam-section" id="sec-reading">
        <div class="sec-heading"><h3>${exam.discourse ? "五" : "四"}、閱讀測驗</h3><span>共 ${exam.reading.length} 篇，每題 2 分</span></div>`;
      exam.reading.forEach((rg) => {
        html += `<div style="margin-bottom:26px;padding-bottom:20px;border-bottom:1px solid var(--border);">
          <div class="passage-box">
            <div style="font-size:12px;font-weight:700;color:var(--primary);margin-bottom:8px;">第 ${escHtml(rg.range)} 題組</div>
            ${rg.paragraphs.map((p) => `<p>${escHtml(p)}</p>`).join("")}
          </div>`;
        rg.questions.forEach((q) => {
          const qid = String(q.num);
          const res = scoreQuestion({ id: qid, type: "choice", answer: q.answer, pts: 2 }, state.answers[qid]);
          const reveal = showAns || (isPractice && res.answered);
          const cls = reveal ? (res.correct ? "is-correct" : "is-wrong") : "";
          const hasImgOpt = ["A", "B", "C", "D"].some((k) => String(q.options[k] || "").startsWith("[IMG:"));
          const longOpt = ["A", "B", "C", "D"].some((k) => String(q.options[k] || "").length > 42);
          html += `
            <div class="q-item ${cls}" id="q-box-${qid}">
              <div class="q-header">
                <div class="q-stem"><span class="q-num">${qid}</span>${escHtml(q.stem)}</div>
                <button type="button" class="flag-btn ${state.flags[qid] ? "flagged" : ""}" data-flag="${qid}">🚩 標記</button>
              </div>`;
          if (q.mapOverlay && q.images && q.images.length) {
            html += `<div class="map-overlay-wrap">
              <img src="${escHtml(q.images[0])}" alt="112學測桑給巴爾地圖" />
              <span class="map-lbl" style="left:24%;top:29%;">North<br/>America</span>
              <span class="map-lbl" style="left:17%;top:43%;">Pacific<br/>Ocean</span>
              <span class="map-lbl" style="left:37%;top:40%;">Atlantic<br/>Ocean</span>
              <span class="map-lbl" style="left:50%;top:28%;">Europe</span>
              <span class="map-lbl" style="left:33%;top:62%;">South<br/>America</span>
              <span class="map-lbl" style="left:50%;top:53%;">Africa</span>
              <span class="map-lbl" style="left:63%;top:32%;">Asia</span>
              <span class="map-lbl" style="left:62%;top:62%;">Indian<br/>Ocean</span>
              <span class="map-lbl" style="left:77%;top:42%;">Pacific<br/>Ocean</span>
              <span class="map-pin" style="left:42.5%;top:36%;">A</span>
              <span class="map-pin" style="left:55%;top:62%;">B</span>
              <span class="map-pin" style="left:63.5%;top:49%;">C</span>
              <span class="map-pin" style="left:54%;top:74%;">D</span>
            </div>`;
          } else if (q.images && q.images.length) {
            html += `<div class="exam-img-strip">${q.images.map((src) => `<img src="${escHtml(src)}" alt="題目附圖" />`).join("")}</div>`;
          }
          html += `
              <div class="opts-grid ${!hasImgOpt && longOpt ? "single-col" : ""}">
                ${["A", "B", "C", "D"]
                  .map((k) => {
                    const picked = state.answers[qid] === k;
                    let optCls = picked ? "selected" : "";
                    if (reveal) {
                      if (k === q.answer) optCls = "opt-correct";
                      else if (picked && k !== q.answer) optCls = "opt-wrong";
                    }
                    return `<button type="button" class="opt-btn ${optCls}" data-q="${qid}" data-opt="${k}"><span class="opt-key">(${k})</span>${renderOptionContent(q.options[k])}</button>`;
                  })
                  .join("")}
              </div>
              ${reveal ? `<div class="q-feedback">官方解答：(${q.answer})</div>` : ""}
            </div>`;
        });
        html += `</div>`;
      });
      html += `</div>`;
    }

    // 6. Mixed (111-115)
    if (exam.mixed) {
      const mx = exam.mixed;
      html += `<div class="exam-section" id="sec-mixed">
        <div class="sec-heading"><h3>第貳部分、混合題</h3><span>共 10 分（含填充、多選與簡答題）</span></div>
        <div class="passage-box"><p>${escHtml(mx.intro)}</p></div>
        ${
          mx.introImages && mx.introImages.length
            ? `<div class="exam-img-strip">${mx.introImages.map((src) => `<img src="${escHtml(src)}" alt="混合題附圖" />`).join("")}</div>`
            : ""
        }
        <div class="mixed-cards-grid">
          ${mx.cards
            .map(
              (c) => `<div class="mixed-card">
                ${c.label ? `<div class="mixed-card-title">${escHtml(c.label)}</div>` : ""}
                ${c.image ? `<img src="${escHtml(c.image)}" alt="${escHtml(c.label)}" style="max-width:100%;max-height:130px;border-radius:8px;margin-bottom:8px;background:#fff;" />` : ""}
                <div>${escHtml(c.body.replace(/\[IMG:[^\]]+\]/g, "").trim())}</div>
              </div>`
            )
            .join("")}
        </div>`;

      mx.questions.forEach((mq) => {
        if (mq.type === "dual_fill") {
          const b0 = mq.blanks[0];
          const b1 = mq.blanks[1];
          const r0 = scoreQuestion({ id: b0, type: "text", answer: mq.answers[b0], pts: 2 }, state.answers[b0]);
          const r1 = scoreQuestion({ id: b1, type: "text", answer: mq.answers[b1], pts: 2 }, state.answers[b1]);
          const rev = showAns || (isPractice && r0.answered && r1.answered);
          html += `
            <div class="q-item" id="q-box-${b0}">
              <div style="font-size:13px;font-weight:700;color:var(--primary);margin-bottom:6px;">${escHtml(mq.instruction)}</div>
              <div class="passage-box" style="margin-bottom:12px;">${escHtml(mq.passage)}</div>
              <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;">
                ${mq.blanks
                  .map((bId) => {
                    const ansList = mq.answers[bId] || [];
                    const br = scoreQuestion({ id: bId, type: "text", answer: ansList, pts: 2 }, state.answers[bId]);
                    return `<label id="q-box-${bId}" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;">
                      <span>(${bId})</span>
                      <input type="text" class="mixed-input" data-text-q="${bId}" value="${escHtml(state.answers[bId] || "")}" placeholder="限填一個單詞" />
                      ${rev ? `<span style="color:${br.correct ? "var(--success)" : "var(--accent)"};font-size:13px;">正解：${escHtml(ansList.join(" / "))}</span>` : ""}
                    </label>`;
                  })
                  .join("")}
              </div>
            </div>`;
        } else if (mq.type === "multi") {
          const pickedArr = Array.isArray(state.answers[mq.id]) ? state.answers[mq.id] : [];
          const res = scoreQuestion({ id: mq.id, type: "multi", answer: mq.answer, totalOpts: Object.keys(mq.choices).length, pts: 4 }, pickedArr);
          const rev = showAns;
          html += `
            <div class="q-item ${rev ? (res.correct ? "is-correct" : "is-wrong") : ""}" id="q-box-${mq.id}">
              <div class="q-header">
                <div class="q-stem"><span class="q-num">${mq.id}</span>${escHtml(mq.prompt)}</div>
                <button type="button" class="flag-btn ${state.flags[mq.id] ? "flagged" : ""}" data-flag="${mq.id}">🚩 標記</button>
              </div>
              <div class="opts-grid single-col">
                ${Object.keys(mq.choices)
                  .sort()
                  .map((k) => {
                    const checked = pickedArr.includes(k);
                    return `<label class="opt-btn ${checked ? "selected" : ""}" style="cursor:pointer;">
                      <input type="checkbox" data-multi-q="${mq.id}" value="${k}" ${checked ? "checked" : ""} style="margin-right:6px;" />
                      <span class="opt-key">(${k})</span>
                      <span>${escHtml(mq.choices[k])}</span>
                    </label>`;
                  })
                  .join("")}
              </div>
              ${rev ? `<div class="q-feedback">官方多選解答：${mq.answer.split("").join(", ")}（本題實得 ${res.earned} / 4 分）</div>` : ""}
            </div>`;
        } else if (mq.type === "short") {
          const res = scoreQuestion({ id: mq.id, type: "text", answer: mq.answers, pts: 2 }, state.answers[mq.id]);
          const rev = showAns || (isPractice && res.answered);
          html += `
            <div class="q-item ${rev ? (res.correct ? "is-correct" : "is-wrong") : ""}" id="q-box-${mq.id}">
              <div class="q-header">
                <div class="q-stem"><span class="q-num">${mq.id}</span>${escHtml(mq.prompt)}</div>
                <button type="button" class="flag-btn ${state.flags[mq.id] ? "flagged" : ""}" data-flag="${mq.id}">🚩 標記</button>
              </div>
              <input type="text" class="mixed-input" style="width:100%;max-width:420px;" data-text-q="${mq.id}" value="${escHtml(state.answers[mq.id] || "")}" placeholder="請輸入英文片語或單字..." />
              ${rev ? `<div class="q-feedback">官方參考解答：${escHtml(mq.answers.join(" / "))}</div>` : ""}
            </div>`;
        }
      });
      html += `</div>`;
    }

    // 7. Non-Choice (Translation & Essay)
    html += `<div class="exam-section" id="sec-nonchoice">
      <div class="sec-heading"><h3>第參部分、非選擇題（中譯英 8 分＋英文作文 20 分）</h3><span>作答後可展開大考中心官方參考答案自我核對</span></div>`;
    if (exam.translations) {
      exam.translations.forEach((tr) => {
        const key = `trans${tr.num}`;
        html += `
          <div class="q-item">
            <div style="font-weight:700;margin-bottom:6px;">中譯英 ${tr.num}. ${escHtml(tr.zh)}（4分）</div>
            <textarea class="nonchoice-textarea" data-nonchoice="${key}" placeholder="在此練習翻譯英文句子...">${escHtml(state.nonChoice[key] || "")}</textarea>
            <details style="margin-top:8px;" ${showAns ? "open" : ""}>
              <summary style="cursor:pointer;font-weight:700;color:var(--primary);font-size:13px;">查看官方滿分參考答案與評分重點</summary>
              <div class="ref-box">
                <div><strong>官方參考答案：</strong>${escHtml(tr.ref)}</div>
                <div style="margin-top:4px;color:var(--ink-muted);"><strong>評分與易錯提醒：</strong>${escHtml(tr.tip)}</div>
              </div>
            </details>
          </div>`;
      });
    }
    if (exam.essay) {
      const wc = countWords(state.nonChoice.essay);
      html += `
        <div class="q-item">
          <div style="font-weight:700;margin-bottom:6px;">英文作文（20分｜至少 120 words）</div>
          <div style="font-size:14px;white-space:pre-line;margin-bottom:10px;">${escHtml(exam.essay.prompt)}</div>
          ${
            exam.essay.images && exam.essay.images.length
              ? `<div class="exam-img-strip">${exam.essay.images.map((src) => `<img src="${escHtml(src)}" alt="作文題示圖片" />`).join("")}</div>`
              : ""
          }
          <textarea class="nonchoice-textarea essay-textarea" data-nonchoice="essay" placeholder="Write your two-paragraph essay here (at least 120 words)...">${escHtml(state.nonChoice.essay || "")}</textarea>
          <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--ink-muted);margin-top:6px;">
            <span>目前單詞數：<strong id="essayWordCount" style="color:${wc >= 120 ? "var(--success)" : "var(--ink)"}">${wc}</strong> words（建議 ≥ 120 字並分兩段）</span>
            <span>評分指標：內容 5 分／組織 5 分／文法句構 5 分／字彙拼字 5 分</span>
          </div>
        </div>`;
    }
    html += `</div>`;

    paper.innerHTML = html;
    renderAnswerSheet(exam);
    bindExamEvents(exam);
    renderResultBanner(exam);
  }

  function countWords(text) {
    const m = String(text || "").trim().match(/[A-Za-z0-9'-]+/g);
    return m ? m.length : 0;
  }

  function renderAnswerSheet(exam) {
    const qList = getQuestionList(exam);
    let answered = 0;
    qList.forEach((q) => {
      if (scoreQuestion(q, state.answers[q.id]).answered) answered++;
    });
    $("#answeredCount").textContent = `${answered} / ${qList.length}`;

    const sections = [
      { id: "sec-vocab", label: "詞彙" },
      { id: "sec-cloze", label: "克漏字" },
    ];
    if (exam.fillIn) sections.push({ id: "sec-fillin", label: "選填" });
    if (exam.discourse) sections.push({ id: "sec-discourse", label: "篇章" });
    if (exam.reading && exam.reading.length) sections.push({ id: "sec-reading", label: "閱讀" });
    if (exam.mixed) sections.push({ id: "sec-mixed", label: "混合" });
    sections.push({ id: "sec-nonchoice", label: "非選" });

    $("#sectionJumps").innerHTML = sections
      .map((s) => `<button type="button" class="jump-pill" data-scroll-sec="${s.id}">${s.label}</button>`)
      .join("");

    $("#sheetGrid").innerHTML = qList
      .map((q) => {
        const res = scoreQuestion(q, state.answers[q.id]);
        const reveal = state.submitted || (state.examMode === "practice" && res.answered);
        let cls = "";
        if (reveal && res.answered) cls = res.correct ? "correct" : "wrong";
        else if (reveal && state.submitted && !res.answered) cls = "wrong";
        else if (res.answered) cls = "done";
        if (state.flags[q.id]) cls += " flagged";
        return `<button type="button" class="sheet-num ${cls}" data-scroll-q="${q.id}">${escHtml(q.label)}</button>`;
      })
      .join("");

    $$("[data-scroll-sec]").forEach((b) =>
      b.addEventListener("click", () => {
        const el = document.getElementById(b.dataset.scrollSec);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      })
    );
    $$("[data-scroll-q]").forEach((b) =>
      b.addEventListener("click", () => {
        const el = document.getElementById(`q-box-${b.dataset.scrollQ}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      })
    );
  }

  function bindExamEvents(exam) {
    $$("[data-q][data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.submitted) return;
        const qid = btn.dataset.q;
        state.answers[qid] = btn.dataset.opt;
        if (state.examMode === "practice") recordMistakeIfWrong(exam, qid);
        renderExamView();
      });
    });

    $$("[data-select-q]").forEach((sel) => {
      sel.addEventListener("change", () => {
        if (state.submitted) return;
        const qid = sel.dataset.selectQ;
        state.answers[qid] = sel.value;
        if (state.examMode === "practice" && sel.value) recordMistakeIfWrong(exam, qid);
        renderExamView();
      });
    });

    $$("[data-text-q]").forEach((inp) => {
      inp.addEventListener("input", () => {
        if (state.submitted) return;
        state.answers[inp.dataset.textQ] = inp.value;
        renderAnswerSheet(exam);
      });
      inp.addEventListener("blur", () => {
        if (state.examMode === "practice" && inp.value.trim()) renderExamView();
      });
    });

    $$("[data-multi-q]").forEach((chk) => {
      chk.addEventListener("change", () => {
        if (state.submitted) return;
        const qid = chk.dataset.multiQ;
        const cur = Array.isArray(state.answers[qid]) ? state.answers[qid].slice() : [];
        if (chk.checked && !cur.includes(chk.value)) cur.push(chk.value);
        if (!chk.checked) {
          const idx = cur.indexOf(chk.value);
          if (idx >= 0) cur.splice(idx, 1);
        }
        state.answers[qid] = cur;
        renderExamView();
      });
    });

    $$("[data-flag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.flag;
        if (state.flags[qid]) delete state.flags[qid];
        else state.flags[qid] = true;
        renderExamView();
      });
    });

    $$("[data-jump-q]").forEach((pill) => {
      pill.addEventListener("click", () => {
        const el = document.getElementById(`q-box-${pill.dataset.jumpQ}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    $$("[data-nonchoice]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const k = ta.dataset.nonchoice;
        state.nonChoice[k] = ta.value;
        if (k === "essay") {
          const wc = countWords(ta.value);
          const el = $("#essayWordCount");
          if (el) {
            el.textContent = wc;
            el.style.color = wc >= 120 ? "var(--success)" : "var(--ink)";
          }
        }
      });
    });
  }

  function recordMistakeIfWrong(exam, qid) {
    const qList = getQuestionList(exam);
    const qMeta = qList.find((x) => x.id === String(qid));
    if (!qMeta || !qMeta.item || qMeta.type === "multi" || qMeta.type === "text") return;
    const res = scoreQuestion(qMeta, state.answers[qid]);
    if (res.answered && !res.correct) {
      addMistake({
        uid: `${exam.year}_${qid}`,
        year: String(exam.year),
        section: qMeta.section,
        num: qid,
        stem: qMeta.item.stem || `${qMeta.section} 第 ${qid} 題`,
        options: qMeta.item.options || (exam.fillIn && qMeta.type === "fillin" ? exam.fillIn.wordBank : null),
        userAnswer: state.answers[qid],
        correctAnswer: qMeta.answer,
      });
    }
  }

  function addMistake(entry) {
    const list = loadJSON(STORAGE_MISTAKES, []);
    const idx = list.findIndex((x) => x.uid === entry.uid);
    if (idx >= 0) list[idx] = entry;
    else list.unshift(entry);
    saveJSON(STORAGE_MISTAKES, list);
    updateMistakeBadge();
  }

  function submitCurrentExam() {
    const exam = getExamById(state.selectedExamId);
    state.submitted = true;
    if (state.timerHandle) {
      clearInterval(state.timerHandle);
      state.timerRunning = false;
    }

    const qList = getQuestionList(exam);
    let score = 0;
    let maxScore = 0;
    qList.forEach((q) => {
      const res = scoreQuestion(q, state.answers[q.id]);
      score += res.earned;
      maxScore += res.max;
      if (!res.correct && q.item && res.answered) {
        recordMistakeIfWrong(exam, q.id);
      }
    });

    if (!exam.isCustom) {
      const scores = loadJSON(STORAGE_SCORES, {});
      scores[String(exam.year)] = {
        score: Number(score.toFixed(1)),
        maxScore,
        date: new Date().toLocaleDateString("zh-TW"),
      };
      saveJSON(STORAGE_SCORES, scores);
    }

    renderExamView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderResultBanner(exam) {
    const banner = $("#examResultBanner");
    if (!state.submitted) {
      banner.classList.add("hidden");
      return;
    }
    const qList = getQuestionList(exam);
    const bySec = {};
    let total = 0;
    let maxTotal = 0;
    qList.forEach((q) => {
      const res = scoreQuestion(q, state.answers[q.id]);
      total += res.earned;
      maxTotal += res.max;
      if (!bySec[q.section]) bySec[q.section] = { earned: 0, max: 0 };
      bySec[q.section].earned += res.earned;
      bySec[q.section].max += res.max;
    });
    const pct = maxTotal ? Math.round((total / maxTotal) * 100) : 0;
    banner.classList.remove("hidden");
    banner.innerHTML = `
      <div class="result-score-box">
        <div style="font-size:12px;font-weight:700;color:var(--ink-muted);">客觀題＋混合題得分</div>
        <div class="result-big">${Number(total.toFixed(1))} <span style="font-size:16px;color:var(--ink-muted);">/ ${maxTotal}</span></div>
        <div style="font-size:13px;font-weight:700;color:${pct >= 80 ? "var(--success)" : "var(--primary)"};">正確率 ${pct}%</div>
      </div>
      <div>
        <div style="font-weight:700;font-size:16px;">${exam.year} 學年度批改完成！答錯題目已自動收錄至「錯題本」</div>
        <div class="result-breakdown">
          ${Object.entries(bySec)
            .map(([sec, d]) => `<span class="breakdown-pill">${escHtml(sec)}：${Number(d.earned.toFixed(1))} / ${d.max}</span>`)
            .join("")}
        </div>
      </div>
    `;
  }

  // --- ANALYSIS VIEW ---
  function renderAnalysisView() {
    const q = state.analysisQuery.trim().toLowerCase();
    const box = $("#analysisContent");

    if (state.analysisTab === "grammar") {
      const items = (ANALYSIS.grammarConcepts || []).filter((g) =>
        !q || JSON.stringify(g).toLowerCase().includes(q)
      );
      box.innerHTML = items.length
        ? items
            .map(
              (g) => `<article class="grammar-card">
                <div class="grammar-top">
                  <h3>${escHtml(g.title)}</h3>
                  <span class="freq-badge">${escHtml(g.frequency)}</span>
                </div>
                <div style="font-size:13px;color:var(--ink-muted);margin-bottom:8px;">出現年份：${g.years.join("、")} 學年度</div>
                <div><strong>核心規則：</strong>${escHtml(g.coreRule)}</div>
                <div class="example-list">
                  ${g.examples
                    .map(
                      (ex) => `<div class="example-row">
                        <div class="example-en"><strong>[${escHtml(ex.year)}]</strong> ${escHtml(ex.sentence)}</div>
                        <div class="example-note">▶ ${escHtml(ex.note)}</div>
                      </div>`
                    )
                    .join("")}
                </div>
                <div class="pitfall-box">
                  <strong>⚠️ 大考常見陷阱：</strong>
                  <ul style="margin:4px 0 0;padding-left:18px;">${g.pitfalls.map((p) => `<li>${escHtml(p)}</li>`).join("")}</ul>
                </div>
              </article>`
            )
            .join("")
        : `<div class="card">查無符合「${escHtml(state.analysisQuery)}」的文法考點。</div>`;
    } else if (state.analysisTab === "patterns") {
      const items = (ANALYSIS.sentencePatterns || []).filter((p) =>
        !q || JSON.stringify(p).toLowerCase().includes(q)
      );
      box.innerHTML = `<div class="cards-grid-2">
        ${items
          .map(
            (p) => `<div class="grammar-card" style="margin-bottom:0;">
              <div class="grammar-top">
                <h3 style="font-family:var(--font-serif);">${escHtml(p.pattern)}</h3>
                <span class="tag">${p.years.join("・")}</span>
              </div>
              <div style="font-weight:700;color:var(--accent);margin-bottom:6px;">${escHtml(p.meaning)}</div>
              <div style="font-size:14px;margin-bottom:10px;">${escHtml(p.structure)}</div>
              <div class="example-row">
                <div class="example-en">${escHtml(p.example)}</div>
              </div>
            </div>`
          )
          .join("")}
      </div>`;
    } else {
      const items = (ANALYSIS.phrases || []).filter((p) =>
        !q || JSON.stringify(p).toLowerCase().includes(q)
      );
      box.innerHTML = `<div class="lex-table-wrap">
        <table class="lex-table">
          <thead>
            <tr>
              <th>高頻片語／連接架構</th>
              <th>出現年數／次數</th>
              <th>年份分佈</th>
              <th>核心語意與真題用法</th>
            </tr>
          </thead>
          <tbody>
            ${items
              .map(
                (p) => `<tr>
                  <td><strong style="font-family:var(--font-serif);font-size:15.5px;color:var(--primary);">${escHtml(p.phrase)}</strong></td>
                  <td><strong>${p.yearCount} 年</strong>（${p.count} 次）</td>
                  <td>${escHtml(p.years)}</td>
                  <td><div>${escHtml(p.meaning)}</div><small style="color:var(--ink-muted);">${escHtml(p.usage)}</small></td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;
    }
  }

  // --- LEXICON VIEW ---
  function renderLexiconView() {
    const q = state.lexiconQuery.trim().toLowerCase();
    const blind = state.blindMode;
    const box = $("#lexiconContent");

    if (state.lexiconTab === "repeated") {
      const items = (ANALYSIS.repeatedTestedWords || []).filter((w) =>
        !q || JSON.stringify(w).toLowerCase().includes(q)
      );
      box.innerHTML = `<div class="lex-table-wrap">
        <table class="lex-table">
          <thead><tr><th>單字</th><th>詞性</th><th>級別</th><th>中文釋義（${blind ? "點擊揭曉" : "複習用"}）</th><th>歷年重複命題紀錄</th></tr></thead>
          <tbody>
            ${items
              .map(
                (w) => `<tr>
                  <td><strong style="font-family:var(--font-serif);font-size:16px;color:var(--primary);">${escHtml(w.word)}</strong></td>
                  <td>${escHtml(w.pos)}</td>
                  <td><span class="tag">${escHtml(w.level)}</span></td>
                  <td><span class="${blind ? "blind-blur" : ""}" onclick="this.classList.toggle('revealed')">${escHtml(w.meaning)}</span></td>
                  <td>${escHtml(w.years)}</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;
    } else if (state.lexiconTab === "highfreq") {
      const items = (ANALYSIS.highFreqVocabulary || []).filter((w) =>
        !q || JSON.stringify(w).toLowerCase().includes(q)
      );
      box.innerHTML = `<div class="lex-table-wrap">
        <table class="lex-table">
          <thead><tr><th>核心字彙</th><th>跨年統計</th><th>詞性</th><th>中文釋義</th><th>大考必背搭配詞</th></tr></thead>
          <tbody>
            ${items
              .map(
                (w) => `<tr>
                  <td><strong style="font-family:var(--font-serif);font-size:16px;color:var(--primary);">${escHtml(w.word)}</strong></td>
                  <td><strong>${w.years} 年</strong> / ${w.count} 次</td>
                  <td>${escHtml(w.pos)}</td>
                  <td><span class="${blind ? "blind-blur" : ""}" onclick="this.classList.toggle('revealed')">${escHtml(w.meaning)}</span></td>
                  <td style="font-family:var(--font-serif);">${escHtml(w.collocation)}</td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;
    } else if (state.lexiconTab === "synonyms") {
      const items = (ANALYSIS.synonymGroups || []).filter((s) =>
        !q || JSON.stringify(s).toLowerCase().includes(q)
      );
      box.innerHTML = `<div class="cards-grid-2">
        ${items
          .map(
            (s) => `<div class="grammar-card" style="margin-bottom:0;">
              <h3 style="margin:0 0 6px;color:var(--primary);">${escHtml(s.concept)}</h3>
              <div class="syn-chips">${s.words.map((w) => `<span class="syn-chip">${escHtml(w)}</span>`).join("")}</div>
              <div class="${blind ? "blind-blur" : ""}" onclick="this.classList.toggle('revealed')" style="font-size:14px;">${escHtml(s.nuance)}</div>
            </div>`
          )
          .join("")}
      </div>`;
    } else {
      const items = (ANALYSIS.confusableWords || []).filter((c) =>
        !q || JSON.stringify(c).toLowerCase().includes(q)
      );
      box.innerHTML = `<div class="cards-grid-2">
        ${items
          .map(
            (c) => `<div class="grammar-card" style="margin-bottom:0;">
              <div class="grammar-top">
                <h3 style="font-family:var(--font-serif);">${escHtml(c.pair)}</h3>
                <span class="freq-badge">易錯高警覺</span>
              </div>
              <div class="${blind ? "blind-blur" : ""}" onclick="this.classList.toggle('revealed')" style="font-weight:700;margin-bottom:6px;">${escHtml(c.meaning)}</div>
              <div style="font-size:13px;color:var(--ink-muted);margin-bottom:8px;">真題出處：${escHtml(c.examRef)}</div>
              <div class="pitfall-box">💡 ${escHtml(c.tip)}</div>
            </div>`
          )
          .join("")}
      </div>`;
    }
  }

  // --- LEXICON FLASHCARD QUIZ ---
  function startVocabQuiz() {
    const pool = [
      ...ANALYSIS.repeatedTestedWords.map((w) => ({ word: w.word, meaning: w.meaning, meta: `${w.pos}｜${w.years}` })),
      ...ANALYSIS.highFreqVocabulary.map((w) => ({ word: w.word, meaning: w.meaning, meta: `${w.pos}｜${w.collocation}` })),
    ];
    const picked = shuffle(pool).slice(0, 10);
    state.quiz = { items: picked, idx: 0, score: 0, answered: false, pool };
    renderVocabQuizModal();
  }

  function renderVocabQuizModal() {
    const box = $("#lexiconQuizModal");
    if (!state.quiz) {
      box.classList.add("hidden");
      return;
    }
    box.classList.remove("hidden");
    const qz = state.quiz;
    if (qz.idx >= qz.items.length) {
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3>🎉 詞彙閃卡抽考完成！</h3>
          <button class="btn btn-ghost btn-sm" id="closeQuizBtn">關閉</button>
        </div>
        <p style="font-size:18px;font-weight:700;color:var(--primary);">本次得分：${qz.score} / ${qz.items.length}</p>
        <button class="btn btn-primary btn-sm" id="restartQuizBtn">再抽 10 題</button>
      `;
      $("#closeQuizBtn").addEventListener("click", () => {
        state.quiz = null;
        renderVocabQuizModal();
      });
      $("#restartQuizBtn").addEventListener("click", startVocabQuiz);
      return;
    }

    const cur = qz.items[qz.idx];
    if (!cur.choices) {
      const distractors = shuffle(qz.pool.filter((x) => x.word !== cur.word))
        .slice(0, 3)
        .map((x) => x.meaning);
      cur.choices = shuffle([cur.meaning, ...distractors]);
    }

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="tag">高頻詞彙快問快答｜第 ${qz.idx + 1} / ${qz.items.length} 題（目前 ${qz.score} 分）</span>
        <button class="btn btn-ghost btn-sm" id="closeQuizBtn">結束測驗</button>
      </div>
      <div class="quiz-card-word">${escHtml(cur.word)}</div>
      <div style="font-size:13px;color:var(--ink-muted);margin-bottom:12px;">${escHtml(cur.meta)}</div>
      <div class="opts-grid">
        ${cur.choices
          .map((ch, i) => {
            let cls = "";
            if (qz.answered) {
              if (ch === cur.meaning) cls = "opt-correct";
              else if (ch === qz.picked) cls = "opt-wrong";
            }
            return `<button type="button" class="opt-btn ${cls}" data-quiz-choice="${i}">${escHtml(ch)}</button>`;
          })
          .join("")}
      </div>
      ${
        qz.answered
          ? `<div style="margin-top:12px;"><button class="btn btn-primary btn-sm" id="nextQuizBtn">下一題 →</button></div>`
          : ""
      }
    `;

    $("#closeQuizBtn").addEventListener("click", () => {
      state.quiz = null;
      renderVocabQuizModal();
    });
    $$("[data-quiz-choice]").forEach((b) => {
      b.addEventListener("click", () => {
        if (qz.answered) return;
        const picked = cur.choices[Number(b.dataset.quizChoice)];
        qz.answered = true;
        qz.picked = picked;
        if (picked === cur.meaning) qz.score++;
        renderVocabQuizModal();
      });
    });
    const nextBtn = $("#nextQuizBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        qz.idx++;
        qz.answered = false;
        qz.picked = null;
        renderVocabQuizModal();
      });
    }
  }

  // --- MISTAKES VIEW ---
  function renderMistakesView() {
    const list = loadJSON(STORAGE_MISTAKES, []);
    const box = $("#mistakesContent");
    if (!list.length) {
      box.innerHTML = `<div class="card" style="text-align:center;padding:40px;">
        <h3>目前尚無錯題紀錄 🎯</h3>
        <p style="color:var(--ink-muted);">前往「模擬考場」練習並交卷後，答錯的題目會自動整理到這裡！</p>
        <button class="btn btn-primary" data-jump="exam">立即前往模擬考場</button>
      </div>`;
      $$("[data-jump]").forEach((b) => b.addEventListener("click", () => setView(b.dataset.jump)));
      return;
    }

    box.innerHTML = list
      .map(
        (m, idx) => `<div class="grammar-card">
          <div class="grammar-top">
            <div><span class="tag">${escHtml(m.year)} 學年度</span> <span class="tag">${escHtml(m.section)} 第 ${escHtml(m.num)} 題</span></div>
            <button class="btn btn-ghost btn-sm" data-del-mistake="${idx}">✓ 已精熟，移除</button>
          </div>
          <div class="q-stem" style="margin:8px 0;">${escHtml(m.stem)}</div>
          <div style="font-size:14px;">
            <span style="color:var(--accent);font-weight:700;">你的答案：(${escHtml(m.userAnswer)})</span>
            &nbsp;&nbsp;|&nbsp;&nbsp;
            <span style="color:var(--success);font-weight:700;">官方正解：(${escHtml(m.correctAnswer)}) ${m.options && m.options[m.correctAnswer] ? escHtml(m.options[m.correctAnswer]) : ""}</span>
          </div>
        </div>`
      )
      .join("");

    $$("[data-del-mistake]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cur = loadJSON(STORAGE_MISTAKES, []);
        cur.splice(Number(btn.dataset.delMistake), 1);
        saveJSON(STORAGE_MISTAKES, cur);
        updateMistakeBadge();
        renderMistakesView();
      });
    });
  }

  // --- INIT ---
  function init() {
    initTheme();
    populateYearSelect();
    updateMistakeBadge();
    renderOverview();

    $$(".nav-btn").forEach((btn) => btn.addEventListener("click", () => setView(btn.dataset.view)));
    $("#brandHome").addEventListener("click", () => setView("overview"));

    $("#quickStartLatest").addEventListener("click", () => startExam("115"));
    $("#quickStartMixed").addEventListener("click", () => startExam("random25"));
    $$("[data-jump]").forEach((b) => b.addEventListener("click", () => setView(b.dataset.jump)));

    $("#examYearSelect").addEventListener("change", (e) => startExam(e.target.value));
    $$(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.examMode = btn.dataset.mode;
        $$(".mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderExamView();
      });
    });
    $("#timerToggleBtn").addEventListener("click", () => toggleTimer());
    $("#timerResetBtn").addEventListener("click", () => {
      const ex = getExamById(state.selectedExamId);
      resetTimer((ex.timeMinutes || 100) * 60, false);
    });
    $("#submitExamBtn").addEventListener("click", submitCurrentExam);
    $("#retakeExamBtn").addEventListener("click", () => startExam(state.selectedExamId));

    // Analysis tabs & search
    $$("[data-atab]").forEach((t) => {
      t.addEventListener("click", () => {
        state.analysisTab = t.dataset.atab;
        $$("[data-atab]").forEach((x) => x.classList.toggle("active", x === t));
        renderAnalysisView();
      });
    });
    $("#analysisSearch").addEventListener("input", (e) => {
      state.analysisQuery = e.target.value;
      renderAnalysisView();
    });

    // Lexicon tabs & search & quiz
    $$("[data-ltab]").forEach((t) => {
      t.addEventListener("click", () => {
        state.lexiconTab = t.dataset.ltab;
        $$("[data-ltab]").forEach((x) => x.classList.toggle("active", x === t));
        renderLexiconView();
      });
    });
    $("#lexiconSearch").addEventListener("input", (e) => {
      state.lexiconQuery = e.target.value;
      renderLexiconView();
    });
    $("#blindModeToggle").addEventListener("change", (e) => {
      state.blindMode = e.target.checked;
      renderLexiconView();
    });
    $("#startVocabQuizBtn").addEventListener("click", startVocabQuiz);

    // Mistakes actions
    $("#clearMistakesBtn").addEventListener("click", () => {
      saveJSON(STORAGE_MISTAKES, []);
      updateMistakeBadge();
      renderMistakesView();
    });
    $("#practiceMistakesBtn").addEventListener("click", () => {
      const list = loadJSON(STORAGE_MISTAKES, []);
      if (!list.length) return;
      const customVocab = list
        .filter((m) => m.options && m.options.A)
        .slice(0, 15)
        .map((m, idx) => ({
          num: idx + 1,
          stem: `[${m.year}學測 ${m.section} Q${m.num}] ${m.stem}`,
          options: m.options,
          answer: m.correctAnswer,
        }));
      if (!customVocab.length) {
        alert("目前錯題為文意選填或非選擇題，請直接對照下方詳解複習！");
        return;
      }
      state.activeCustomExam = {
        year: "錯題複習專卷",
        isCustom: true,
        curriculum: "個人錯題重練",
        timeMinutes: 20,
        vocab: customVocab,
        cloze: [],
        fillIn: null,
        discourse: null,
        reading: [],
        mixed: null,
        translations: null,
        essay: null,
      };
      state.selectedExamId = "random25";
      state.answers = {};
      state.flags = {};
      state.submitted = false;
      resetTimer(20 * 60, true);
      setView("exam");
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
