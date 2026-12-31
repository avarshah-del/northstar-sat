(function () {
  const store = window.NorthstarStore;
  const engine = window.NorthstarEngine;
  const api = window.NorthstarApi;
  const tax = window.NorthstarTaxonomy;
  const app = document.getElementById("app");

  const NAV = [
    ["#/", "Home"],
    ["#/diagnostic", "Diagnostic"],
    ["#/practice", "Practice"],
    ["#/test", "Adaptive Test"],
    ["#/report", "Report"],
    ["#/plan", "Study Plan"],
    ["#/schedule", "Schedule"],
    ["#/tutor", "Tutor"],
    ["#/mistakes", "Mistakes"],
    ["#/strategy", "Strategy"],
    ["#/profile", "Profile"],
    ["#/import", "Import"],
  ];

  const EMPTY_SCORES = [
    { exam_name: "SAT", score_label: "Total", score_value: "", taken_on: "" },
    { exam_name: "SAT", score_label: "Reading and Writing", score_value: "", taken_on: "" },
    { exam_name: "SAT", score_label: "Math", score_value: "", taken_on: "" },
    { exam_name: "PSAT", score_label: "Total", score_value: "", taken_on: "" },
    { exam_name: "ACT", score_label: "Composite", score_value: "", taken_on: "" },
    { exam_name: "Other", score_label: "Score", score_value: "", taken_on: "" },
  ];

  let state = store.read();
  let bankReady = false;
  let backend = { ok: false, message: api.SETUP_MESSAGE };
  let route = parseRoute();
  let ui = {};
  let saveTimer = 0;
  let testTimer = 0;
  let testSaver = 0;

  function parseRoute() {
    const hash = location.hash.replace(/^#/, "") || "/";
    const [path, query] = hash.split("?");
    const parts = path.split("/").filter(Boolean);
    return { path: "/" + parts.join("/"), parts, params: new URLSearchParams(query || "") };
  }

  function go(hash) {
    location.hash = hash;
  }

  function persist() {
    const savedAt = store.write(state);
    api.syncState(state);
    return savedAt;
  }

  function stamp(savedAt) {
    if (!savedAt) return "Not saved yet";
    const date = new Date(savedAt);
    if (Number.isNaN(date.getTime())) return "Not saved yet";
    return `Saved ${date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}`;
  }

  function saveBar() {
    return `<div class="save-row">
      <button class="btn-outline" data-action="save-progress">Save progress</button>
      <p class="teal" aria-live="polite">${stamp(state.savedAt)}</p>
    </div>`;
  }

  function backendBanner() {
    if (backend.ok) return "";
    return `<p class="banner">${escapeHtml(backend.message || api.SETUP_MESSAGE)}</p>`;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function html(value) {
    return value ? `<div class="prose-sat">${value}</div>` : "";
  }

  function formatWhen(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  }

  function shell(content, opts = {}) {
    if (opts.bare) {
      app.innerHTML = `<main class="page">${content}</main>${overlays()}`;
      bind();
      return;
    }
    const testing = route.parts[0] === "run";
    if (testing) {
      app.innerHTML = content + overlays();
      bind();
      return;
    }
    const path = route.path === "/" ? "#/" : `#${route.path}`;
    app.innerHTML = `
      <div>
        <header class="app-header">
          <div class="header-inner">
            <a class="brand" href="#/">Northstar SAT</a>
          </div>
          <nav class="nav">
            ${NAV.map(([href, label]) => `<a href="${href}" class="${path === href || (href !== "#/" && path.startsWith(href)) ? "active" : ""}">${label}</a>`).join("")}
          </nav>
        </header>
        <main class="page">${backendBanner()}${content}</main>
      </div>
      ${overlays()}`;
    bind();
  }

  function overlays() {
    return `
      ${ui.hintsOpen ? hintDrawer() : ""}
      ${ui.scratch ? scratchpad() : ""}
      ${ui.desmos ? desmosPanel() : ""}
      ${ui.reference ? referenceSheet() : ""}
    `;
  }

  function hintDrawer() {
    const hints = ui.hintSource?.hints || [];
    const revealed = ui.hintCount || 0;
    return `<aside class="panel-right hints">
      <div class="panel-head"><h2 class="serif-title">Tutor hints</h2><button class="btn-outline" data-action="close-hints">Close</button></div>
      <div style="padding:1rem; overflow:auto; display:grid; gap:0.75rem;">
        ${hints.slice(0, revealed).map((hint, i) => `<div class="card"><p class="tiny muted">STEP ${i + 1}</p><p>${escapeHtml(hint)}</p></div>`).join("")}
        ${revealed < hints.length ? `<button class="btn-navy" data-action="reveal-hint">${revealed === 0 ? "Show a nudge" : revealed === 1 ? "Show the concept" : "Show the setup"}</button>` : ""}
        ${ui.hintSource?.james_lu_tip && revealed > 0 ? `<div class="card" style="background:#fff4d8"><p class="tiny" style="color:var(--gold);font-weight:600">JAMES LU TIP</p><p>${escapeHtml(ui.hintSource.james_lu_tip)}</p></div>` : ""}
      </div>
    </aside>`;
  }

  function desmosPanel() {
    return `<aside class="panel-right desmos">
      <div class="panel-head"><p class="navy" style="font-weight:600;font-size:1.125rem">Desmos calculator</p><button class="btn-outline" data-action="close-desmos">Close</button></div>
      <iframe title="Desmos graphing calculator" src="https://www.desmos.com/calculator" style="flex:1;border:0;width:100%"></iframe>
    </aside>`;
  }

  function referenceSheet() {
    const cards = [
      ["Circle", "A = πr²    C = 2πr"],
      ["Rectangle", "A = lw"],
      ["Triangle", "A = ½bh"],
      ["Pythagorean theorem", "a² + b² = c²"],
      ["Special right triangles", "45-45-90: x, x, x√2. 30-60-90: x, x√3, 2x."],
      ["Rectangular prism", "V = lwh"],
      ["Cylinder", "V = πr²h"],
      ["Sphere", "V = ⁴⁄₃πr³"],
      ["Cone", "V = ⅓πr²h"],
      ["Pyramid", "V = ⅓lwh"],
    ];
    return `<div class="modal"><div class="modal-card">
      <div class="panel-head" style="padding:0 0 1rem"><h2 class="serif-title">Math Reference</h2><button class="btn-outline" data-action="close-reference">Close</button></div>
      <div class="ref-grid">${cards.map(([t, f]) => `<div class="ref-card"><p class="navy" style="font-weight:500">${t}</p><p class="mono">${f}</p></div>`).join("")}</div>
      <p class="muted" style="margin-top:1rem">A circle has 360 degrees. Arc length and sector area are proportional to the central angle. The number of degrees in a full circle and these volume formulas match the Digital SAT reference sheet.</p>
    </div></div>`;
  }

  function scratchpad() {
    return `<div class="overlay">
      <div class="scratch">
        <div class="panel-head" style="flex-wrap:wrap; gap:0.5rem">
          ${["pen", "highlighter", "eraser"].map((tool) => `<button class="tool-btn" data-action="scratch-tool" data-tool="${tool}" style="${ui.scratchTool === tool ? "background:var(--navy);color:#fff" : ""}">${tool}</button>`).join("")}
          ${["#1b3358", "#d85a3a", "#1f6f64", "#c5922c"].map((c) => `<button class="swatch" data-action="scratch-color" data-color="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join("")}
          <button class="btn-outline" data-action="scratch-clear">Clear</button>
          <button class="btn-coral" data-action="close-scratch" style="margin-left:auto">Close</button>
        </div>
        <canvas id="scratch-canvas" style="width:100%;height:calc(100% - 58px);touch-action:none"></canvas>
      </div>
    </div>`;
  }

  function toolkit(opts = {}) {
    return `<div class="btn-row" style="margin-top:0">
      ${opts.hints ? `<button class="tool-btn" data-action="open-hints">Hints</button>` : ""}
      <button class="tool-btn" data-action="open-scratch">Scratchpad</button>
      <button class="tool-btn desmos" data-action="open-desmos">Desmos calculator</button>
      ${opts.reference ? `<button class="tool-btn" data-action="open-reference">Math reference</button>` : ""}
    </div>`;
  }

  function questionPane(question, answer, eliminated, reveal, selectedCorrect, canEliminate) {
    if (!question) return "";
    const leftEmpty = !question.passage_html && !question.table_or_svg_data;
    return `<div class="q-grid">
      <section class="card">
        <p class="tiny muted" style="text-transform:uppercase;letter-spacing:0.04em">${escapeHtml(question.domain)} · ${escapeHtml(question.skill)}</p>
        ${html(question.passage_html)}
        ${html(question.table_or_svg_data)}
        ${leftEmpty ? `<p class="muted" style="margin-top:1.5rem">Use the prompt and choices on the right. Open the Desmos calculator or scratchpad if you need workspace.</p>` : ""}
      </section>
      <section class="card">
        ${html(question.prompt_html)}
        ${question.format === "spr"
          ? `<label class="field" style="margin-top:1rem"><span class="muted">Student-produced response</span>
              <input class="box mono" data-field="answer" value="${escapeHtml(answer || "")}" ${reveal ? "disabled" : ""} placeholder="e.g. 12, 3/4, -2.5" /></label>`
          : `<div class="stack-sm" style="margin-top:1rem">${(question.choices || []).map((choice) => {
              const crossed = (eliminated || []).includes(choice.label);
              const selected = answer === choice.label;
              const correct = reveal && choice.is_correct;
              const wrong = reveal && selected && !choice.is_correct;
              return `<div class="choice-row">
                <button class="choice ${correct ? "correct" : wrong ? "wrong" : selected ? "selected" : ""} ${crossed ? "choice-eliminated" : ""}" data-action="choose" data-label="${choice.label}" ${reveal ? "disabled" : ""}>
                  <span style="font-weight:600;margin-right:0.4rem">${choice.label}.</span>${choice.content_html}
                  ${reveal && choice.explanation ? `<p class="muted" style="margin-top:0.5rem">${escapeHtml(choice.explanation)}</p>` : ""}
                </button>
                ${canEliminate && !reveal ? `<button class="btn-outline" data-action="eliminate" data-label="${choice.label}" title="Eliminate choice">ABC</button>` : ""}
              </div>`;
            }).join("")}</div>`}
        ${reveal ? `<div class="explain">
          <p style="font-weight:500">${selectedCorrect ? "Correct" : "Not quite"} · Answer ${escapeHtml(question.correct_answer || "")}</p>
          <p style="margin-top:0.5rem">${escapeHtml(question.overall_explanation || "")}</p>
          ${question.james_lu_tip ? `<p class="navy" style="margin-top:0.5rem"><span style="font-weight:600">James Lu tip: </span>${escapeHtml(question.james_lu_tip)}</p>` : ""}
        </div>` : ""}
      </section>
    </div>`;
  }

  function renderOnboarding(profileMode) {
    const draft = ui.draft || loadDraft();
    ui.draft = draft;
    const steps = ["Your details", "Starter info", "Other scores", "Khan Academy", "Calendar"];
    const step = draft.step || 0;
    const body = `
      <div class="center-card stack">
        <div>
          <p class="teal" style="font-weight:500">${profileMode ? "Profile" : "First visit setup"}</p>
          <h1 class="serif-title">${profileMode ? "Your SAT plan" : "Set up your SAT plan"}</h1>
          <p style="margin-top:0.5rem;font-size:1.125rem;line-height:2rem">Add your name, phone number, starter goals, and any scores you already have. Then connect Khan Academy and Google Calendar so practice stays on a schedule. Each step saves as you go, so leaving and coming back keeps your place.</p>
        </div>
        ${saveBar()}
        <ol class="steps">${steps.map((label, i) => `<li><button data-action="onboard-step" data-step="${i}" class="${step === i ? "active" : ""}">${i + 1}. ${label}</button></li>`).join("")}</ol>
        ${step === 0 ? `<section class="card-lg stack">
          ${field("Full name", "name", draft.name, "Your name")}
          ${field("Phone number", "phone", draft.phone, "555 010 2233")}
          <p class="muted">Your phone number stays in Northstar. It is not sent to Groq, Khan Academy, or Google Calendar.</p>
        </section>` : ""}
        ${step === 1 ? `<section class="card-lg stack">
          ${field("Grade or year", "grade", draft.grade, "11th grade")}
          ${field("Target SAT score", "target", draft.target, "1400")}
          ${field("Test date", "testDate", draft.testDate, "", "date")}
          ${field("Daily question goal", "goal", draft.goal, "20")}
        </section>` : ""}
        ${step === 2 ? `<section class="card-lg stack">
          <p>Enter any scores you already have. Leave a row blank if you have not taken that test.</p>
          ${draft.scores.map((score, i) => `<div class="score-row">
            <p class="navy" style="align-self:center;font-weight:500">${escapeHtml(score.exam_name)} · ${escapeHtml(score.score_label)}</p>
            <input class="box" data-score="${i}" data-score-field="score_value" value="${escapeHtml(score.score_value)}" placeholder="Score" />
            <input class="box" type="date" data-score="${i}" data-score-field="taken_on" value="${escapeHtml(score.taken_on)}" />
          </div>`).join("")}
        </section>` : ""}
        ${step === 3 ? `<section class="card-lg stack">
          <p>Khan Academy no longer offers a public progress API. Connect your username, then enter the SAT Math and Reading and Writing mastery percentages from your Khan Academy Progress page. Until those numbers are saved, Northstar shows labeled sample progress. Opening Khan Academy uses a new tab, so this setup stays here.</p>
          ${field("Khan Academy username", "khanUser", draft.khanUser, "your-username")}
          ${field("SAT Math mastery %", "khanMath", draft.khanMath, "42")}
          ${field("SAT Reading and Writing mastery %", "khanRw", draft.khanRw, "51")}
          <a class="teal" href="https://www.khanacademy.org/profile/me/progress" target="_blank" rel="noopener noreferrer" data-action="khan-open">Open Khan Academy Progress</a>
          <button class="btn-navy" data-action="save-khan">Save Khan Academy progress</button>
          ${ui.khanNote ? `<p>${escapeHtml(ui.khanNote)}</p>` : ""}
        </section>` : ""}
        ${step === 4 ? `<section class="card-lg stack">
          <p>Google Calendar holds the dedicated study times and deadlines that keep you on task. You can also add those times later on the Schedule page. Groq is available on the Tutor page for the next task.</p>
          <p class="muted">${escapeHtml(ui.calendarNote || (backend.ok ? "Google Calendar is optional. Study times still save here." : api.SETUP_MESSAGE))}</p>
          <button class="btn-navy" data-action="connect-calendar">${backend.googleConfigured ? "Connect Google Calendar" : "Google Calendar keys not added yet"}</button>
        </section>` : ""}
        ${ui.error ? `<p class="coral">${escapeHtml(ui.error)}</p>` : ""}
        <div class="btn-row">
          ${step > 0 ? `<button class="btn-outline" data-action="onboard-step" data-step="${step - 1}">Back</button>` : ""}
          ${step < steps.length - 1
            ? `<button class="btn-coral" data-action="onboard-step" data-step="${step + 1}">Continue</button>`
            : `<button class="btn-coral" data-action="finish-onboarding">${profileMode ? "Save profile" : "Finish setup"}</button>`}
        </div>
        ${saveBar()}
      </div>`;
    shell(body, { bare: !profileMode });
  }

  function field(label, name, value, placeholder, type = "text") {
    return `<label class="field"><span>${label}</span><input class="box" data-draft="${name}" type="${type}" value="${escapeHtml(value || "")}" placeholder="${escapeHtml(placeholder || "")}" /></label>`;
  }

  function loadDraft() {
    const local = store.readLocal("northstar-onboarding-draft");
    if (local) return local;
    return {
      step: state.user.onboarding_step || 0,
      name: ["Student", ""].includes(state.user.display_name) ? "" : state.user.display_name,
      phone: state.user.phone || "",
      grade: state.user.grade || "",
      target: state.user.target_score ? String(state.user.target_score) : "",
      testDate: state.user.test_date || "",
      goal: String(state.user.daily_goal || 20),
      scores: EMPTY_SCORES.map((slot) => {
        const found = state.scores.find((row) => row.exam_name === slot.exam_name && row.score_label === slot.score_label);
        return found ? { ...slot, ...found } : { ...slot };
      }),
      khanUser: state.user.khan_username || "",
      khanMath: "",
      khanRw: "",
      savedAt: state.savedAt,
    };
  }

  function applyDraftToState(draft, complete) {
    if (draft.name) state.user.display_name = draft.name.trim().slice(0, 80);
    state.user.phone = draft.phone || "";
    state.user.grade = draft.grade || "";
    state.user.target_score = draft.target ? Number(draft.target) : null;
    state.user.test_date = draft.testDate || "";
    state.user.daily_goal = Math.max(5, Math.min(80, Number(draft.goal || 20)));
    state.user.khan_username = draft.khanUser || "";
    state.user.onboarding_step = draft.step || 0;
    state.scores = (draft.scores || []).filter((s) => String(s.score_value || "").trim());
    if (draft.khanUser) {
      state.khan = [
        { course_name: "SAT Math", mastery_percent: Number(draft.khanMath || 0), source: Number(draft.khanMath || 0) ? "student" : "sample" },
        { course_name: "SAT Reading and Writing", mastery_percent: Number(draft.khanRw || 0), source: Number(draft.khanRw || 0) ? "student" : "sample" },
      ];
    }
    if (complete) state.user.onboarding_completed = true;
    persist();
    store.writeLocal("northstar-onboarding-draft", { ...draft, savedAt: state.savedAt });
    if (complete) store.writeLocal("northstar-onboarding-complete", true);
  }

  function renderHome() {
    const data = engine.dashboard(state);
    const answered = data.today.questions_answered || 0;
    const goal = data.user.daily_goal || 20;
    const pct = Math.min(100, Math.round((answered / goal) * 100));
    const domains = data.mastery.filter((m) => m.dimension_type === "domain");
    const khanSample = !data.khan.length || data.khan.every((row) => row.source === "sample");
    const first = (data.user.display_name || "Student").split(" ")[0];
    shell(`<div class="stack">
      ${saveBar()}
      <section class="hero">
        <p class="kicker">Digital SAT prep</p>
        <h1 class="serif">Welcome back, ${escapeHtml(first)}</h1>
        <p class="lead">Diagnose specific skills, then drill the exact question types and passage genres that are costing you points.${data.user.target_score ? ` Target score ${data.user.target_score}.` : ""}${data.user.test_date ? ` Test date ${escapeHtml(data.user.test_date)}.` : ""}</p>
        <div class="btn-row">
          <a class="btn-coral" href="#/diagnostic">${data.user.diagnostic_completed ? "Retake diagnostic" : "Start diagnostic"}</a>
          <a class="btn-white" href="#/practice">Quick practice</a>
          <a class="btn-ghost" href="#/test">Adaptive test</a>
          <a class="btn-ghost" href="#/schedule">Schedule</a>
          <a class="btn-ghost" href="#/tutor">Ask Groq</a>
        </div>
      </section>
      <section class="grid-3">
        <div class="card">
          <p class="muted">Daily goal</p>
          <div style="display:flex;align-items:center;gap:1rem;margin-top:0.75rem">
            <div class="goal-ring" style="background:conic-gradient(#d85a3a ${pct}%, #efe6d6 0)"><span>${Math.min(answered, goal)}/${goal}</span></div>
            <div>
              <p style="font-size:1.5rem;font-weight:600">${data.today.questions_correct || 0} correct</p>
              <p class="muted">${data.today.minutes_studied || 0} min studied today</p>
            </div>
          </div>
        </div>
        <div class="card"><p class="muted">Streak</p><p class="stat">${data.user.current_streak} ${data.user.current_streak === 1 ? "day" : "days"}</p><p class="muted">Longest streak ${data.user.longest_streak}</p></div>
        <div class="card"><p class="muted">Mistake queue</p><p class="stat">${data.dueMistakes}</p><a class="coral" href="#/mistakes">Review due questions</a></div>
      </section>
      <section class="grid-2">
        <div class="card">
          <div style="display:flex;justify-content:space-between"><h2 class="serif-title">Khan Academy</h2><a class="coral" href="#/profile">Update</a></div>
          ${khanSample ? `<p class="coral" style="margin-top:0.5rem">Sample progress. Enter your Khan Academy mastery on Profile to replace it.</p>` : ""}
          <p class="muted">${data.user.khan_username ? `Connected as ${escapeHtml(data.user.khan_username)}` : "No Khan Academy username saved yet."}</p>
          <ul class="list-reset stack" style="margin-top:0.75rem">
            ${(data.khan.length ? data.khan : [
              { course_name: "SAT Math", mastery_percent: 42, source: "sample" },
              { course_name: "SAT Reading and Writing", mastery_percent: 51, source: "sample" },
            ]).map((row) => `<li><div style="display:flex;justify-content:space-between"><span>${escapeHtml(row.course_name)}</span><span>${row.mastery_percent}%</span></div><div class="bar"><i style="width:${Math.min(100, row.mastery_percent)}%"></i></div></li>`).join("")}
          </ul>
        </div>
        <div class="card">
          <div style="display:flex;justify-content:space-between"><h2 class="serif-title">Next study time</h2><a class="coral" href="#/schedule">Open schedule</a></div>
          ${data.nextBlock ? `<div style="margin-top:0.75rem"><p class="navy" style="font-size:1.25rem;font-weight:600">${escapeHtml(data.nextBlock.title)}</p><p>${formatWhen(data.nextBlock.starts_at)} to ${formatWhen(data.nextBlock.ends_at)}</p>${data.nextBlock.deadline_at ? `<p class="coral">Deadline ${formatWhen(data.nextBlock.deadline_at)}</p>` : ""}</div>` : `<p class="muted" style="margin-top:0.75rem">No study time is scheduled. Add a dedicated block and a deadline so the next task stays on track.</p>`}
          <p class="muted" style="margin-top:0.75rem">${data.user.google_connected ? "Google Calendar is connected." : "Google Calendar is not connected yet. Study times still save here."}</p>
        </div>
      </section>
      <section class="card">
        <div style="display:flex;justify-content:space-between"><h2 class="serif-title">Domain mastery</h2><a class="coral" href="#/report">Full breakdown</a></div>
        ${domains.length === 0 ? `<p class="muted" style="margin-top:0.75rem">Take the diagnostic to unlock skill, question-type, and passage-genre mastery.</p>` : domains.map((row) => `<div style="margin-top:0.75rem"><div style="display:flex;justify-content:space-between"><span>${escapeHtml(row.dimension_key)}</span><span>${Math.round(Number(row.accuracy) * 100)}% accuracy</span></div><div class="bar"><i style="width:${Math.min(100, Number(row.accuracy) * 100)}%"></i></div></div>`).join("")}
      </section>
      <section class="card">
        <h2 class="serif-title">Next targeted reps</h2>
        ${data.plan.length === 0 ? `<p class="muted">Your study plan appears after the diagnostic or a few practice sets.</p>` : `<ul class="list-reset stack-sm" style="margin-top:0.75rem">${data.plan.slice(0, 4).map((item) => `<li class="plan-item"><div><p style="font-size:1.125rem;font-weight:500">${escapeHtml(item.title)}</p><p class="muted">${escapeHtml(item.reason)}</p></div><a class="btn-navy" href="#/practice?${new URLSearchParams(item.filter)}">Practice this weakness</a></li>`).join("")}</ul>`}
      </section>
      <p class="muted">Question bank: ${data.bankSize} original items. ${tax.sectionLabel("reading_writing")} and Math both feed the same mastery model. ${tax.labelize("content_type")} filters live in practice.</p>
    </div>`);
  }

  function renderDiagnostic() {
    shell(`<div class="stack">${saveBar()}
      <div class="center-card card-lg">
        <p class="muted">Diagnostic assessment</p>
        <h1 class="serif-title">Granular diagnostic</h1>
        <p class="muted" style="margin-top:0.75rem">This set samples every College Board domain, plus question archetypes and passage genres. The report goes past Math versus Reading: it flags weak skills, slow pacing, and the exact practice filters to drill next.</p>
        <ul class="plain" style="margin-top:1rem">
          <li>Reading and Writing and Math, including grid-in items</li>
          <li>Accuracy and timing against Digital SAT target times</li>
          <li>Missed questions enter the spaced-repetition queue</li>
        </ul>
        ${ui.error ? `<p class="coral">${escapeHtml(ui.error)}</p>` : ""}
        <button class="btn-coral" data-action="start-diagnostic" style="margin-top:1.25rem">Begin diagnostic</button>
      </div>
    </div>`);
  }

  function renderPractice() {
    const filters = ui.filters || {
      section: route.params.get("section") || "",
      domain: route.params.get("domain") || "",
      skill: route.params.get("skill") || "",
      archetype: route.params.get("archetype") || "",
      content_type: route.params.get("content_type") || "",
      difficulty: route.params.get("difficulty") || "",
    };
    ui.filters = filters;
    if (!ui.question) loadPractice();
    const options = engine.filterOptions(state);
    const domains = filters.section ? tax.DOMAINS[filters.section] || [] : [...tax.DOMAINS.reading_writing, ...tax.DOMAINS.math];
    const skills = filters.domain ? tax.SKILLS[filters.domain] || [] : [];
    const scoped = options.filter((o) => (!filters.section || o.section === filters.section) && (!filters.domain || o.domain === filters.domain) && (!filters.skill || o.skill === filters.skill));
    const archetypes = [...new Set(scoped.map((o) => o.question_type_archetype))];
    const contents = [...new Set(scoped.map((o) => o.content_type))];
    const q = ui.full || ui.question;
    shell(`<div class="stack">
      <div><h1 class="serif-title">Quick practice</h1><p class="muted">One question at a time. Filter by the exact weakness from your diagnostic.</p></div>
      ${saveBar()}
      <div class="filters">
        ${select("Section", "section", filters.section, [["", "All"], ["reading_writing", "Reading and Writing"], ["math", "Math"]])}
        ${select("Domain", "domain", filters.domain, [["", "All"], ...domains.map((d) => [d, d])])}
        ${select("Skill", "skill", filters.skill, [["", "All"], ...skills.map((d) => [d, d])])}
        ${select("Question type", "archetype", filters.archetype, [["", "All"], ...archetypes.map((d) => [d, tax.labelize(d)])])}
        ${select("Content type", "content_type", filters.content_type, [["", "All"], ...contents.map((d) => [d, tax.labelize(d)])])}
        ${select("Difficulty", "difficulty", filters.difficulty, [["", "All"], ["easy", "Easy"], ["medium", "Medium"], ["hard", "Hard"]])}
      </div>
      ${toolkit({ hints: true, reference: true })}
      ${ui.error ? `<p class="coral">${escapeHtml(ui.error)}</p>` : ""}
      ${q ? questionPane(q, ui.answer, [], ui.reveal, ui.correct, false) : ""}
      <div class="btn-row">${ui.reveal ? `<button class="btn-coral" data-action="next-practice">Next question</button>` : `<button class="btn-navy" data-action="check-practice">Check answer</button>`}</div>
    </div>`);
    ui.hintSource = ui.full || ui.question;
  }

  function select(label, name, value, options) {
    return `<label class="field"><span>${label}</span><select class="box" data-filter="${name}">${options.map(([v, l]) => `<option value="${escapeHtml(v)}" ${v === value ? "selected" : ""}>${escapeHtml(l)}</option>`).join("")}</select></label>`;
  }

  function loadPractice() {
    const picked = engine.practiceQuestion(state, ui.filters || {});
    ui.question = picked ? engine.publicQuestion(picked, false) : null;
    ui.full = null;
    ui.answer = "";
    ui.reveal = false;
    ui.correct = null;
    ui.hintCount = 0;
    ui.started = Date.now();
    ui.error = picked ? "" : "No questions match those filters";
  }

  function renderTestStart() {
    shell(`<div class="stack">${saveBar()}
      <div class="center-card card-lg">
        <p class="muted">Bluebook-style runner</p>
        <h1 class="serif-title">Two-module adaptive test</h1>
        <p class="muted" style="margin-top:0.75rem">Reading and Writing Module 1 routes you to an easier or harder Module 2. Math does the same. You get a countdown timer, strikethrough, flags, a question navigator, the math reference sheet, and Desmos.</p>
        <p class="muted" style="margin-top:0.75rem">This starter form uses 16 Reading and Writing questions and 14 Math questions per module so the bank can keep Module 2 pools distinct. Scores are estimated on the 400–1600 scale.</p>
        ${ui.error ? `<p class="coral">${escapeHtml(ui.error)}</p>` : ""}
        <button class="btn-navy" data-action="start-test" style="margin-top:1.25rem">Start adaptive test</button>
      </div>
    </div>`);
  }

  function renderRun() {
    const sessionId = route.parts[1];
    const session = state.sessions[sessionId];
    if (!session) {
      shell(`<p class="coral">Could not load session</p>`, { bare: true });
      return;
    }
    if (session.status === "completed") {
      go(`#/report?session=${sessionId}`);
      return;
    }
    const payload = engine.sessionPayload(state, session, false);
    const mod = payload.currentModule;
    const index = ui.testIndex || 0;
    const question = payload.questions[index];
    const response = payload.responses.find((r) => r.question_id === question?.id);
    if (!question || !mod) {
      shell(`<p class="muted">Loading test…</p>`, { bare: true });
      return;
    }
    if (ui.remaining == null) ui.remaining = mod.time_remaining_sec;
    const minutes = Math.floor(ui.remaining / 60);
    const seconds = String(ui.remaining % 60).padStart(2, "0");
    const math = question.section === "math" || mod.section === "math";
    const answers = Object.fromEntries(payload.responses.filter((r) => r.answer).map((r) => [r.question_id, r.answer]));
    shell(`<div class="test-shell">
      <header class="test-top">
        <div>
          <p style="font-weight:600">${session.mode === "diagnostic" ? "Diagnostic" : "Adaptive Test"} · ${mod.section === "math" ? "Math" : "Reading and Writing"}${session.mode !== "diagnostic" ? ` Module ${mod.module_number}` : ""}</p>
          <p class="muted">${mod.route === "harder" ? "Harder Module 2" : mod.route === "easier" ? "Easier Module 2" : "Mixed difficulty"}</p>
        </div>
        <div class="btn-row" style="margin-left:auto;margin-top:0">
          <button class="btn-outline" data-action="toggle-timer">${ui.hideTimer ? "Show timer" : "Hide timer"}</button>
          ${ui.hideTimer ? "" : `<span class="timer">${minutes}:${seconds}</span>`}
          ${toolkit({ reference: math })}
          ${saveBar()}
          <button class="btn-outline ${response?.flagged ? "flagged" : ""}" data-action="flag">${response?.flagged ? "Flagged" : "Flag"}</button>
        </div>
      </header>
      <div class="page" style="width:100%">
        ${questionPane(question, answers[question.id] || "", response?.eliminated_choices || [], false, null, true)}
      </div>
      <footer class="test-bottom">
        <div class="btn-row" style="margin-top:0">
          <button class="btn-outline" data-action="test-back" ${index === 0 ? "disabled" : ""}>Back</button>
          <button class="btn-outline" data-action="toggle-nav">Question ${index + 1} of ${payload.questions.length}</button>
          ${index < payload.questions.length - 1 ? `<button class="btn-navy" data-action="test-next">Next</button>` : `<button class="btn-coral" data-action="submit-module">Submit module</button>`}
        </div>
        ${ui.navOpen ? `<div class="nav-grid">${payload.questions.map((q, i) => {
          const r = payload.responses.find((item) => item.question_id === q.id);
          return `<button class="${r?.flagged ? "flag" : r?.answer ? "answered" : ""}" data-action="jump" data-index="${i}">${i + 1}</button>`;
        }).join("")}</div>` : ""}
      </footer>
    </div>`, { bare: true });
    startTestClock(sessionId);
  }

  function startTestClock(sessionId) {
    clearInterval(testTimer);
    clearInterval(testSaver);
    testTimer = setInterval(() => {
      ui.remaining = Math.max(0, (ui.remaining || 0) - 1);
      const timer = document.querySelector(".timer");
      if (timer && !ui.hideTimer) {
        const minutes = Math.floor(ui.remaining / 60);
        const seconds = String(ui.remaining % 60).padStart(2, "0");
        timer.textContent = `${minutes}:${seconds}`;
      }
      if (ui.remaining === 0) submitModule(sessionId);
    }, 1000);
    testSaver = setInterval(() => {
      try {
        engine.saveResponse(state, sessionId, { timeRemainingSec: ui.remaining });
        persist();
      } catch { /* ignore */ }
    }, 10000);
  }

  function submitModule(sessionId) {
    clearInterval(testTimer);
    clearInterval(testSaver);
    try {
      const payload = engine.submitModule(state, sessionId);
      persist();
      ui.testIndex = 0;
      ui.remaining = payload.currentModule?.time_remaining_sec ?? 0;
      ui.navOpen = false;
      if (payload.session.status === "completed") go(`#/report?session=${sessionId}`);
      else render();
    } catch (err) {
      ui.error = err.message;
      render();
    }
  }

  function renderReport() {
    const mastery = Object.values(state.mastery);
    const latestLocal = engine.latestCompleted(state);
    const sessionId = route.params.get("session");
    const report = sessionId ? engine.sessionReport(state, sessionId) : null;
    const latest = report?.session || latestLocal;
    const groups = {
      domain: mastery.filter((m) => m.dimension_type === "domain"),
      skill: mastery.filter((m) => m.dimension_type === "skill"),
      archetype: mastery.filter((m) => m.dimension_type === "archetype"),
      content: mastery.filter((m) => m.dimension_type === "content_type"),
    };
    shell(`<div class="stack">
      ${saveBar()}
      <div><h1 class="serif-title">Weakness report</h1><p class="muted">Strengths and gaps by domain, skill, question type, and passage or problem genre. Slow work is flagged separately from misses.</p></div>
      ${latest ? `<section class="hero"><p>${latest.mode === "diagnostic" ? "Diagnostic estimate" : "Adaptive test estimate"}</p><p class="serif" style="font-size:3rem">${latest.total_score}</p><p>Reading and Writing ${latest.rw_score} · Math ${latest.math_score}</p>${latest.mode !== "diagnostic" ? `<p>Module 2 routes: R&W ${latest.rw_module2_route || "—"} · Math ${latest.math_module2_route || "—"}</p>` : ""}</section>` : ""}
      ${masteryBlock("Domains", groups.domain)}
      ${masteryBlock("Specific skills", groups.skill, "skill")}
      ${masteryBlock("Question types", groups.archetype, "archetype")}
      ${masteryBlock("Content and passage types", groups.content, "content_type")}
      ${report?.breakdown ? `<section class="card"><h2 class="serif-title">This session</h2><div class="grid-2" style="margin-top:0.75rem">${Object.entries(report.breakdown).map(([key, row]) => `<div class="soft"><div><p style="font-weight:500">${escapeHtml(key.replace(":", " · "))}</p><p class="muted">${row.correct}/${row.attempts} correct · avg ${Math.round(row.time / Math.max(1, row.attempts))}s vs ${Math.round(row.target / Math.max(1, row.attempts))}s target</p></div></div>`).join("")}</div></section>` : ""}
      <section class="card"><h2 class="serif-title">Targeted study plan</h2><ul class="list-reset stack-sm" style="margin-top:0.75rem">${state.plan.map((item) => `<li class="plan-item"><div><p style="font-weight:500">${escapeHtml(item.title)}</p><p class="muted">${escapeHtml(item.reason)}</p></div><a class="btn-navy" href="#/practice?${new URLSearchParams(item.filter)}">Practice this weakness</a></li>`).join("")}</ul></section>
    </div>`);
  }

  function masteryBlock(title, rows, filterKey) {
    return `<section class="card"><h2 class="serif-title">${title}</h2>${
      rows.length === 0
        ? `<p class="muted">No data yet. Finish a diagnostic or a practice set.</p>`
        : rows.map((row) => {
            const accuracy = Math.round(Number(row.accuracy) * 100);
            const slow = row.pacing_flag === "slow";
            const weak = accuracy < 70 || slow;
            return `<div class="card" style="margin-top:0.75rem">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;flex-wrap:wrap">
                <p style="font-weight:500">${escapeHtml(tax.labelize(row.dimension_key))}</p>
                <p>${accuracy}% · ${Math.round(Number(row.avg_time_sec))}s / ${row.target_time_sec}s${slow ? " · slow" : ""}${weak ? " · needs work" : " · strength"}</p>
              </div>
              <div class="bar thin"><i class="${weak ? "weak" : ""}" style="width:${Math.min(100, Number(row.mastery_score))}%"></i></div>
              ${filterKey && weak ? `<a class="coral" href="#/practice?${filterKey}=${encodeURIComponent(row.dimension_key)}">Practice this weakness</a>` : ""}
            </div>`;
          }).join("")
    }</section>`;
  }

  function renderPlan() {
    shell(`<div class="stack">${saveBar()}
      <h1 class="serif-title">Study plan</h1>
      <p class="muted">Built from your diagnostic and practice history. Each item opens a pre-filtered drill.</p>
      <ul class="list-reset stack">${state.plan.length === 0 ? `<li class="muted">Complete the diagnostic to generate a plan.</li>` : state.plan.map((item) => `<li class="card"><p style="font-weight:500">${escapeHtml(item.title)}</p><p class="muted">${escapeHtml(item.reason)}</p><div class="btn-row"><a class="btn-navy" href="#/practice?${new URLSearchParams(item.filter)}">Practice this weakness</a><a class="btn-outline" href="#/schedule">Add a study time</a></div></li>`).join("")}</ul>
    </div>`);
  }

  function renderSchedule() {
    const draft = ui.schedule || store.readLocal("northstar-page-schedule")?.state || { title: "", starts: "", ends: "", deadline: "", notes: "" };
    ui.schedule = draft;
    shell(`<div class="stack">
      ${saveBar()}
      <h1 class="serif-title">Schedule</h1>
      <p>Add a dedicated time for each task and a deadline so the work has a finish line. Connected Google Calendar events are created from these study blocks.</p>
      <p class="muted">${backend.ok ? (backend.googleConfigured ? "Google Calendar can be connected from this page." : "Google Calendar credentials are not added yet. Study times still save in Northstar.") : api.SETUP_MESSAGE}</p>
      ${ui.status ? `<p class="teal">${escapeHtml(ui.status)}</p>` : ""}
      <button class="btn-navy" data-action="connect-calendar">${backend.googleConfigured ? "Connect Google Calendar" : "Google Calendar keys not added yet"}</button>
      <section class="card-lg grid-2">
        <label class="field" style="grid-column:1/-1"><span>Task</span><input class="box" data-schedule="title" value="${escapeHtml(draft.title)}" placeholder="Algebra practice set" /></label>
        <label class="field"><span>Start</span><input class="box" type="datetime-local" data-schedule="starts" value="${escapeHtml(draft.starts)}" /></label>
        <label class="field"><span>End</span><input class="box" type="datetime-local" data-schedule="ends" value="${escapeHtml(draft.ends)}" /></label>
        <label class="field"><span>Deadline</span><input class="box" type="datetime-local" data-schedule="deadline" value="${escapeHtml(draft.deadline)}" /></label>
        <label class="field"><span>Notes</span><input class="box" data-schedule="notes" value="${escapeHtml(draft.notes)}" placeholder="Finish 12 questions" /></label>
        ${ui.error ? `<p class="coral">${escapeHtml(ui.error)}</p>` : ""}
        <button class="btn-coral" data-action="add-block">Add study time</button>
      </section>
      <ul class="list-reset stack">
        ${state.blocks.length === 0 ? `<li class="muted">No study times yet. Add one so the next task has a start and a deadline.</li>` : state.blocks.map((block) => `<li class="card">
          <p class="navy" style="font-size:1.25rem;font-weight:600">${escapeHtml(block.title)}</p>
          <p>${formatWhen(block.starts_at)} to ${formatWhen(block.ends_at)}</p>
          ${block.deadline_at ? `<p class="coral">Deadline ${formatWhen(block.deadline_at)}</p>` : ""}
          ${block.notes ? `<p class="muted">${escapeHtml(block.notes)}</p>` : ""}
          <p class="muted">${block.google_event_id ? "On Google Calendar" : "Saved in Northstar"}</p>
          <button class="btn-outline" data-action="remove-block" data-id="${block.id}">Remove</button>
        </li>`).join("")}
      </ul>
    </div>`);
  }

  function renderTutor() {
    shell(`<div class="stack">
      ${saveBar()}
      <h1 class="serif-title">Groq study coach</h1>
      <p>Ask Groq what to do next. The coach can see your pending study tasks and scheduled times. It does not receive your phone number. When a live answer is available, your question and those study details are sent to Groq. Live answers use Groq after GROQ_API_KEY is added. The key is free from https://console.groq.com/keys.</p>
      ${backend.ok ? "" : `<p class="banner">${api.SETUP_MESSAGE}</p>`}
      <label class="field"><span>Question</span><textarea class="box" data-field="tutor" style="height:9rem">${escapeHtml(ui.tutorPrompt || "")}</textarea></label>
      <button class="btn-navy" data-action="ask-tutor">${ui.busy ? "Asking Groq…" : "Ask Groq"}</button>
      ${ui.error ? `<p class="coral">${escapeHtml(ui.error)}</p>` : ""}
      ${ui.tutorReply ? `<section class="card-lg">${ui.tutorSample ? `<p class="coral" style="font-weight:500;margin-bottom:0.5rem">Sample tutor reply. Live Groq answers appear after GROQ_API_KEY is added. The key is free from https://console.groq.com/keys.</p>` : ""}<p style="white-space:pre-wrap">${escapeHtml(ui.tutorReply)}</p></section>` : ""}
    </div>`);
  }

  function renderMistakes() {
    const payload = engine.mistakesPayload(state);
    const index = ui.mistakeIndex || 0;
    const question = ui.mistakeFull || payload.due[index];
    shell(`<div class="stack">
      ${saveBar()}
      <h1 class="serif-title">Mistake review</h1>
      <p class="muted">Missed questions return after 1, 3, 7, then 14 days. A miss resets the interval.</p>
      <p>${payload.due.length} due now · ${payload.items.filter((i) => !i.resolved).length} still in the queue</p>
      ${payload.items.length ? `<ul class="plain muted">${payload.items.slice(0, 8).map((item) => `<li>${escapeHtml(item.domain)} · ${escapeHtml(item.skill)}: ${item.resolved ? "cleared" : `review stage ${item.review_stage}, next ${new Date(item.next_review_at).toLocaleString()}`}</li>`).join("")}</ul>` : ""}
      ${!payload.due[index] ? `<p class="card muted">Nothing is due yet. Missed questions return after 1 day, then 3, 7, and 14 days if you keep getting them right.</p>` : `
        ${questionPane(question, ui.mistakeAnswer || "", [], ui.mistakeReveal, ui.mistakeCorrect, false)}
        ${ui.mistakeReveal ? `<button class="btn-coral" data-action="next-mistake">Next review</button>` : `<button class="btn-navy" data-action="check-mistake">Check answer</button>`}
      `}
    </div>`);
  }

  function renderStrategy() {
    const sections = [
      ["Desmos mastery for Math", [
        "When a problem hides a constant, replace x and y with subscripted stand-ins such as x_1 and use a tilde regression so Desmos solves for the unknown.",
        "Add a curly-brace constraint like {p > 0} when a constant must stay positive, a length, or a probability.",
        "To lock a constant that must work for every x, simulate a list: x_1 = [1...10], then keep only the value that stays fixed.",
        "For a system, regress both equations at once with brackets: [LHS1, LHS2] ~ [RHS1, RHS2].",
        "If the item gives points or a table, enter the table and regress the model that matches the family of the function.",
        "On word problems with equation choices, plug in a convenient point from the story and eliminate any equation that misses it.",
      ]],
      ["Grammar and punctuation", [
        "Run the independent-clause check first: find a subject and a main verb that does not start with to or that, or end in -ing, and watch dependent starters such as while, although, since, because, and if.",
        "Punctuation priority: colon; then period, semicolon, or comma plus FANBOYS; then an isolated comma; then a dash sandwich or parentheses; then no punctuation.",
        "Title-name rule: do not put punctuation between a title and the name that follows it, as in astronaut Buzz Aldrin.",
        "Verb flowchart: if by, as, or to sits right after the blank, consider an -ed form; use the 3-to-1 singular/plural odd-one-out; check whether the sentence already has a main verb; then match tense.",
      ]],
      ["Reading under time", [
        "Read the entire short passage to the end before you trust a choice. Digital SAT items often turn on the last sentence.",
        "When two choices both feel plausible, ask what the paragraph would look like if each one were right, then find the exact phrase that kills the stronger distractor.",
      ]],
    ];
    shell(`<div class="stack">${saveBar()}
      <h1 class="serif-title">Strategy guide</h1>
      <p class="muted">These are the James Lu SAT Prep habits built into hints and explanations across the bank. Use them as a checklist, then confirm every answer against the passage or the equation.</p>
      ${sections.map(([title, items]) => `<section class="card"><h2 class="serif-title">${title}</h2><ul class="plain">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>`).join("")}
    </div>`);
  }

  function renderImport() {
    shell(`<div class="stack">${saveBar()}
      <h1 class="serif-title">Your question importer</h1>
      <p>Paste or upload JSON or CSV using the College Board taxonomy fields: section, domain, skill, question_type_archetype, content_type, difficulty, format, prompt_html, correct_answer, and choices. Imported questions stay private to you. They cannot replace the shared SAT question bank, and other visitors cannot see them.</p>
      <input type="file" accept=".json,.csv,text/csv,application/json" data-action="import-file" />
      <textarea class="box" data-field="import" style="height:18rem;font-family:ui-monospace,Menlo,monospace">${escapeHtml(ui.importText || "")}</textarea>
      <div class="btn-row">
        <button class="btn-navy" data-action="import-json">Import JSON</button>
        <button class="btn-outline" data-action="import-csv">Import CSV</button>
      </div>
      ${ui.importResult ? `<p class="${/fail|could not|invalid|error/i.test(ui.importResult) ? "coral" : "teal"}">${escapeHtml(ui.importResult)}</p>` : ""}
    </div>`);
  }

  function parseCsv(text) {
    const lines = text.split(/\r?\n/).filter((line) => line.trim());
    if (lines.length < 2) return [];
    const headers = splitCsvLine(lines[0]).map((h) => h.trim());
    return lines.slice(1).map((line) => {
      const cols = splitCsvLine(line);
      const row = {};
      headers.forEach((h, i) => { row[h] = cols[i] ?? ""; });
      const choices = ["A", "B", "C", "D"].filter((label) => row[`choice_${label.toLowerCase()}`]).map((label) => ({
        label,
        content_html: row[`choice_${label.toLowerCase()}`],
        explanation: row[`explanation_${label.toLowerCase()}`] || "See the overall explanation.",
        is_correct: row.correct_answer?.toUpperCase() === label,
      }));
      return { ...row, format: row.format || "mcq", hints: row.hints ? row.hints.split("||") : [], target_time_sec: Number(row.target_time_sec || 75), choices };
    });
  }

  function splitCsvLine(line) {
    const out = [];
    let current = "";
    let quoted = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (quoted && line[i + 1] === '"') { current += '"'; i++; }
        else quoted = !quoted;
      } else if (ch === "," && !quoted) { out.push(current); current = ""; }
      else current += ch;
    }
    out.push(current);
    return out;
  }

  function importItems(items) {
    const errors = [];
    let inserted = 0;
    items.forEach((item, index) => {
      if (!item.section || !item.domain || !item.skill || !item.prompt_html || !item.correct_answer || !item.overall_explanation) {
        errors.push(`Item ${index + 1}: missing required fields`);
        return;
      }
      const key = String(item.id || `imp-${index + 1}`).replace(/[^A-Za-z0-9._:-]/g, "-");
      if (engine.allQuestions({ imports: [] }).some((q) => q.id === key) || bankHas(key)) {
        errors.push(`Item ${index + 1}: ${key} belongs to the shared question bank and cannot be replaced`);
        return;
      }
      const id = `local:${key}`;
      state.imports = (state.imports || []).filter((q) => q.id !== id);
      state.imports.push({
        ...item,
        id,
        hints: item.hints || [],
        format: item.format || "mcq",
        target_time_sec: item.target_time_sec || 75,
        module_pool: item.module_pool || "any",
        source: "import",
      });
      inserted += 1;
    });
    persist();
    ui.importResult = `Imported ${inserted} ${inserted === 1 ? "question" : "questions"}.${errors.length ? " Issues: " + errors.join(" ") : ""}`;
  }

  function bankHas(id) {
    return engine.findQuestion({ imports: [] }, id);
  }

  function render() {
    route = parseRoute();
    if (!bankReady) {
      app.innerHTML = `<p class="muted" style="padding:2rem">Loading your setup…</p>`;
      return;
    }
    if (!state.user.onboarding_completed && route.path !== "/onboarding") {
      go("#/onboarding");
      return;
    }
    if (route.path === "/onboarding") return renderOnboarding(false);
    if (route.path === "/profile") return renderOnboarding(true);
    if (route.path === "/" || route.path === "") return renderHome();
    if (route.path === "/diagnostic") return renderDiagnostic();
    if (route.path === "/practice") return renderPractice();
    if (route.path === "/test") return renderTestStart();
    if (route.parts[0] === "run") return renderRun();
    if (route.path === "/report" || route.path === "/progress") return renderReport();
    if (route.path === "/plan") return renderPlan();
    if (route.path === "/schedule") return renderSchedule();
    if (route.path === "/tutor") return renderTutor();
    if (route.path === "/mistakes") return renderMistakes();
    if (route.path === "/strategy") return renderStrategy();
    if (route.path === "/import") return renderImport();
    renderHome();
  }

  function bind() {
    app.querySelectorAll("[data-action]").forEach((el) => {
      el.addEventListener("click", onAction);
    });
    app.querySelectorAll("[data-draft]").forEach((el) => {
      el.addEventListener("input", () => {
        ui.draft[el.dataset.draft] = el.value;
        queueDraftSave();
      });
    });
    app.querySelectorAll("[data-score]").forEach((el) => {
      el.addEventListener("input", () => {
        ui.draft.scores[Number(el.dataset.score)][el.dataset.scoreField] = el.value;
        queueDraftSave();
      });
    });
    app.querySelectorAll("[data-filter]").forEach((el) => {
      el.addEventListener("change", () => {
        const name = el.dataset.filter;
        ui.filters[name] = el.value;
        if (name === "section") Object.assign(ui.filters, { domain: "", skill: "", archetype: "", content_type: "" });
        if (name === "domain") Object.assign(ui.filters, { skill: "", archetype: "", content_type: "" });
        if (name === "skill") Object.assign(ui.filters, { archetype: "", content_type: "" });
        ui.question = null;
        render();
      });
    });
    const answer = app.querySelector("[data-field=answer]");
    if (answer) answer.addEventListener("input", () => {
      if (route.parts[0] === "run") saveTestAnswer(answer.value);
      else if (route.path === "/mistakes") ui.mistakeAnswer = answer.value;
      else ui.answer = answer.value;
    });
    const tutor = app.querySelector("[data-field=tutor]");
    if (tutor) tutor.addEventListener("input", () => { ui.tutorPrompt = tutor.value; });
    const importer = app.querySelector("[data-field=import]");
    if (importer) importer.addEventListener("input", () => { ui.importText = importer.value; });
    app.querySelectorAll("[data-schedule]").forEach((el) => {
      el.addEventListener("input", () => {
        ui.schedule[el.dataset.schedule] = el.value;
        store.writeLocal("northstar-page-schedule", { state: ui.schedule, savedAt: new Date().toISOString() });
      });
    });
    const file = app.querySelector("[data-action=import-file]");
    if (file) file.addEventListener("change", async () => {
      if (file.files?.[0]) {
        ui.importText = await file.files[0].text();
        render();
      }
    });
    setupScratch();
  }

  function queueDraftSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      applyDraftToState(ui.draft, false);
      const label = app.querySelector(".save-row .teal");
      if (label) label.textContent = stamp(state.savedAt);
    }, 400);
  }

  async function onAction(event) {
    const el = event.currentTarget;
    const action = el.dataset.action;
    if (action === "save-progress") {
      persist();
      render();
    } else if (action === "onboard-step") {
      ui.draft.step = Number(el.dataset.step);
      applyDraftToState(ui.draft, false);
      render();
    } else if (action === "khan-open") {
      applyDraftToState(ui.draft, false);
    } else if (action === "save-khan") {
      applyDraftToState(ui.draft, false);
      ui.khanNote = "Khan Academy progress saved.";
      render();
    } else if (action === "connect-calendar") {
      if (!backend.ok || !backend.googleConfigured) {
        ui.calendarNote = backend.ok
          ? "Google Calendar credentials are not added yet. Study times still save in Northstar."
          : api.SETUP_MESSAGE;
        ui.status = ui.calendarNote;
        render();
        return;
      }
      try {
        const json = await api.request("/api/calendar/connect", { method: "POST", body: "{}" });
        location.href = json.url;
      } catch (err) {
        ui.calendarNote = err.message || api.SETUP_MESSAGE;
        render();
      }
    } else if (action === "finish-onboarding") {
      if (!ui.draft.name?.trim()) { ui.error = "Enter your name."; render(); return; }
      const digits = String(ui.draft.phone || "").replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) { ui.error = "Enter a phone number with 7 to 15 digits."; render(); return; }
      applyDraftToState(ui.draft, true);
      go("#/");
    } else if (action === "start-diagnostic") {
      const payload = engine.startSession(state, "diagnostic");
      persist();
      ui.testIndex = 0;
      ui.remaining = payload.currentModule?.time_remaining_sec;
      go(`#/run/${payload.session.id}`);
    } else if (action === "start-test") {
      const payload = engine.startSession(state, "full_adaptive");
      persist();
      ui.testIndex = 0;
      ui.remaining = payload.currentModule?.time_remaining_sec;
      go(`#/run/${payload.session.id}`);
    } else if (action === "check-practice") {
      checkPractice();
    } else if (action === "next-practice") {
      ui.question = null;
      render();
    } else if (action === "choose") {
      if (route.parts[0] === "run") saveTestAnswer(el.dataset.label);
      else if (route.path === "/mistakes") { ui.mistakeAnswer = el.dataset.label; render(); }
      else { ui.answer = el.dataset.label; render(); }
    } else if (action === "eliminate") {
      toggleEliminate(el.dataset.label);
    } else if (action === "open-hints") { ui.hintsOpen = true; render(); }
    else if (action === "close-hints") { ui.hintsOpen = false; render(); }
    else if (action === "reveal-hint") { ui.hintCount = Math.min(3, (ui.hintCount || 0) + 1); render(); }
    else if (action === "open-scratch") { ui.hintsOpen = false; ui.scratch = true; ui.scratchTool = ui.scratchTool || "pen"; ui.scratchColor = ui.scratchColor || "#1b3358"; render(); }
    else if (action === "close-scratch") { ui.scratch = false; render(); }
    else if (action === "scratch-tool") { ui.scratchTool = el.dataset.tool; render(); }
    else if (action === "scratch-color") { ui.scratchColor = el.dataset.color; }
    else if (action === "scratch-clear") { const c = document.getElementById("scratch-canvas"); c?.getContext("2d")?.clearRect(0, 0, c.width, c.height); }
    else if (action === "open-desmos") { ui.hintsOpen = false; ui.desmos = true; render(); }
    else if (action === "close-desmos") { ui.desmos = false; render(); }
    else if (action === "open-reference") { ui.reference = true; render(); }
    else if (action === "close-reference") { ui.reference = false; render(); }
    else if (action === "toggle-timer") { ui.hideTimer = !ui.hideTimer; render(); }
    else if (action === "flag") { flagQuestion(); }
    else if (action === "test-back") { ui.testIndex = Math.max(0, (ui.testIndex || 0) - 1); render(); }
    else if (action === "test-next") { ui.testIndex = (ui.testIndex || 0) + 1; render(); }
    else if (action === "toggle-nav") { ui.navOpen = !ui.navOpen; render(); }
    else if (action === "jump") { ui.testIndex = Number(el.dataset.index); ui.navOpen = false; render(); }
    else if (action === "submit-module") { submitModule(route.parts[1]); }
    else if (action === "add-block") { addBlock(); }
    else if (action === "remove-block") { state.blocks = state.blocks.filter((b) => b.id !== el.dataset.id); persist(); render(); }
    else if (action === "ask-tutor") { askTutor(); }
    else if (action === "check-mistake") { checkMistake(); }
    else if (action === "next-mistake") {
      const due = engine.mistakesPayload(state).due;
      if ((ui.mistakeIndex || 0) < due.length - 1) {
        ui.mistakeIndex = (ui.mistakeIndex || 0) + 1;
        ui.mistakeReveal = false;
        ui.mistakeAnswer = "";
        ui.mistakeFull = null;
      } else {
        ui.mistakeIndex = 0;
        ui.mistakeReveal = false;
        ui.mistakeFull = null;
      }
      render();
    } else if (action === "import-json") {
      try { importItems(JSON.parse(ui.importText || "[]")); } catch { ui.importResult = "JSON could not be parsed"; }
      render();
    } else if (action === "import-csv") {
      importItems(parseCsv(ui.importText || ""));
      render();
    }
  }

  function checkPractice() {
    if (!ui.question || !ui.answer) return;
    const full = engine.findQuestion(state, ui.question.id);
    const isCorrect = engine.answersMatch(ui.answer, full.correct_answer, full.format);
    engine.recordAttempt(state, full, isCorrect, Math.max(1, Math.round((Date.now() - ui.started) / 1000)), ui.answer, ui.hintCount || 0, route.params.get("source") || "practice");
    engine.rebuildStudyPlan(state);
    persist();
    ui.correct = isCorrect;
    ui.full = engine.publicQuestion(full, true);
    ui.reveal = true;
    render();
  }

  function checkMistake() {
    const due = engine.mistakesPayload(state).due;
    const question = due[ui.mistakeIndex || 0];
    if (!question || !ui.mistakeAnswer) return;
    const full = engine.findQuestion(state, question.id);
    const isCorrect = engine.answersMatch(ui.mistakeAnswer, full.correct_answer, full.format);
    engine.recordAttempt(state, full, isCorrect, 60, ui.mistakeAnswer, 0, "mistake");
    engine.reviewMistake(state, full.id, isCorrect);
    engine.rebuildStudyPlan(state);
    persist();
    ui.mistakeCorrect = isCorrect;
    ui.mistakeFull = engine.publicQuestion(full, true);
    ui.mistakeReveal = true;
    render();
  }

  function saveTestAnswer(value) {
    const sessionId = route.parts[1];
    const session = state.sessions[sessionId];
    const payload = engine.sessionPayload(state, session, false);
    const question = payload.questions[ui.testIndex || 0];
    engine.saveResponse(state, sessionId, { questionId: question.id, answer: value, timeRemainingSec: ui.remaining });
    persist();
    render();
  }

  function toggleEliminate(label) {
    const sessionId = route.parts[1];
    const session = state.sessions[sessionId];
    const payload = engine.sessionPayload(state, session, false);
    const question = payload.questions[ui.testIndex || 0];
    const response = payload.responses.find((r) => r.question_id === question.id);
    const current = new Set(response?.eliminated_choices || []);
    if (current.has(label)) current.delete(label); else current.add(label);
    engine.saveResponse(state, sessionId, { questionId: question.id, eliminated: [...current] });
    persist();
    render();
  }

  function flagQuestion() {
    const sessionId = route.parts[1];
    const session = state.sessions[sessionId];
    const payload = engine.sessionPayload(state, session, false);
    const question = payload.questions[ui.testIndex || 0];
    const response = payload.responses.find((r) => r.question_id === question.id);
    engine.saveResponse(state, sessionId, { questionId: question.id, flagged: !response?.flagged });
    persist();
    render();
  }

  function addBlock() {
    const draft = ui.schedule;
    if (!draft.title || !draft.starts || !draft.ends) {
      ui.error = "Add a title, start time, and end time.";
      render();
      return;
    }
    if (new Date(draft.ends) <= new Date(draft.starts)) {
      ui.error = "End time must be after the start time.";
      render();
      return;
    }
    state.blocks.push({
      id: store.uid(),
      title: draft.title,
      starts_at: new Date(draft.starts).toISOString(),
      ends_at: new Date(draft.ends).toISOString(),
      deadline_at: draft.deadline ? new Date(draft.deadline).toISOString() : null,
      notes: draft.notes || null,
      google_event_id: null,
    });
    persist();
    ui.status = backend.ok ? "Study time saved." : "Study time saved in this browser. Calendar sync is not set up yet.";
    ui.schedule = { title: "", starts: "", ends: "", deadline: "", notes: "" };
    ui.error = "";
    render();
    if (backend.ok) {
      api.request("/api/calendar", { method: "POST", body: JSON.stringify({
        title: state.blocks[state.blocks.length - 1].title,
        starts_at: state.blocks[state.blocks.length - 1].starts_at,
        ends_at: state.blocks[state.blocks.length - 1].ends_at,
        deadline_at: state.blocks[state.blocks.length - 1].deadline_at,
        notes: state.blocks[state.blocks.length - 1].notes,
      }) }).catch(() => undefined);
    }
  }

  async function askTutor() {
    ui.error = "";
    ui.busy = true;
    render();
    if (!backend.ok) {
      ui.busy = false;
      ui.tutorSample = true;
      ui.tutorReply = "Tutor and sync are not set up yet. Practice still works on this device. Use the hint drawer and the strategy guide, and keep the next task on your schedule.";
      render();
      return;
    }
    try {
      const json = await api.request("/api/tutor", {
        method: "POST",
        body: JSON.stringify({
          prompt: ui.tutorPrompt || "",
          target_score: state.user.target_score,
          plan: state.plan.map((item) => item.title),
          blocks: state.blocks.slice(0, 6).map((b) => ({ title: b.title, starts_at: b.starts_at, deadline_at: b.deadline_at })),
        }),
      });
      ui.tutorReply = json.text || "";
      ui.tutorSample = Boolean(json.sample);
    } catch (err) {
      ui.tutorSample = true;
      ui.tutorReply = api.SETUP_MESSAGE;
      ui.error = "";
    }
    ui.busy = false;
    render();
  }

  function setupScratch() {
    const canvas = document.getElementById("scratch-canvas");
    if (!canvas) return;
    const parent = canvas.parentElement;
    canvas.width = parent.clientWidth;
    canvas.height = parent.clientHeight;
    const ctx = canvas.getContext("2d");
    let drawing = false;
    const pos = (event) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    canvas.addEventListener("pointerdown", (event) => {
      drawing = true;
      const { x, y } = pos(event);
      ctx.beginPath();
      ctx.moveTo(x, y);
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!drawing) return;
      const { x, y } = pos(event);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (ui.scratchTool === "eraser") {
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 22;
      } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = ui.scratchColor || "#1b3358";
        ctx.globalAlpha = ui.scratchTool === "highlighter" ? 0.28 : 1;
        ctx.lineWidth = ui.scratchTool === "highlighter" ? 16 : 2.4;
      }
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.globalAlpha = 1;
    });
    const end = () => { drawing = false; };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointerleave", end);
  }

  async function boot() {
    const base = window.NORTHSTAR_BASE || "./";
    const bank = await fetch(`${base}data/bank.json`).then((r) => r.json());
    engine.setBank(bank);
    bankReady = true;
    backend = await api.probe();
    if (route.params.get("calendar") === "connected") ui.status = "Google Calendar is connected.";
    if (route.params.get("calendar") === "error") ui.status = "Google Calendar could not be connected. Study times still save in Northstar.";
    render();
  }

  window.addEventListener("hashchange", () => {
    if (parseRoute().path !== "/practice") ui.question = null;
    render();
  });
  window.addEventListener("pageshow", () => {
    state = store.read();
    render();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      state = store.read();
      if (route.path === "/onboarding" || route.path === "/profile") ui.draft = loadDraft();
      render();
    }
  });

  boot().catch((err) => {
    app.innerHTML = `<p class="coral" style="padding:2rem">Could not load the question bank. ${escapeHtml(err.message)}</p>`;
  });
})();
