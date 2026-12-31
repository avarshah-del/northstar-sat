(function (global) {
  const { DOMAINS, REVIEW_INTERVALS_DAYS } = global.NorthstarTaxonomy;
  const { answersMatch, estimateSectionScore, routeModule2, masteryFrom } = global.NorthstarScoring;
  const { sanitizeHtml } = global.NorthstarSanitize;
  const store = global.NorthstarStore;

  let bank = [];

  function setBank(items) {
    bank = Array.isArray(items) ? items : [];
  }

  function allQuestions(state) {
    return [...bank, ...(state.imports || [])];
  }

  function findQuestion(state, id) {
    return allQuestions(state).find((q) => q.id === id) || null;
  }

  function publicQuestion(q, reveal) {
    if (!q) return null;
    return {
      id: q.id,
      section: q.section,
      domain: q.domain,
      skill: q.skill,
      question_type_archetype: q.question_type_archetype,
      content_type: q.content_type,
      difficulty: q.difficulty,
      format: q.format,
      passage_html: sanitizeHtml(q.passage_html),
      prompt_html: sanitizeHtml(q.prompt_html),
      table_or_svg_data: sanitizeHtml(q.table_or_svg_data),
      target_time_sec: q.target_time_sec,
      choices: (q.choices || []).map((c) => ({
        label: c.label,
        content_html: sanitizeHtml(c.content_html),
        explanation: reveal ? c.explanation : undefined,
        is_correct: reveal ? c.is_correct : undefined,
      })),
      correct_answer: reveal ? q.correct_answer : undefined,
      overall_explanation: reveal ? q.overall_explanation : undefined,
      hints: q.hints || [],
      james_lu_tip: q.james_lu_tip || null,
    };
  }

  function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function matches(q, filters) {
    if (filters.section && q.section !== filters.section) return false;
    if (filters.domain && q.domain !== filters.domain) return false;
    if (filters.skill && q.skill !== filters.skill) return false;
    if (filters.archetype && q.question_type_archetype !== filters.archetype) return false;
    if (filters.content_type && q.content_type !== filters.content_type) return false;
    if (filters.difficulty && q.difficulty !== filters.difficulty) return false;
    return true;
  }

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function bumpDaily(state, isCorrect, timeSpentSec) {
    const day = todayKey();
    const row = state.daily[day] || { questions_answered: 0, questions_correct: 0, minutes_studied: 0, goal_met: false };
    row.questions_answered += 1;
    row.questions_correct += isCorrect ? 1 : 0;
    row.minutes_studied += Math.max(1, Math.round(timeSpentSec / 60));
    if (row.questions_answered >= (state.user.daily_goal || 20)) row.goal_met = true;
    state.daily[day] = row;
    const last = state.user.last_activity_date;
    if (last !== day) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const streak = last === yesterday ? (state.user.current_streak || 0) + 1 : 1;
      state.user.current_streak = streak;
      state.user.longest_streak = Math.max(state.user.longest_streak || 0, streak);
      state.user.last_activity_date = day;
    }
  }

  function recordAttempt(state, question, isCorrect, timeSpentSec, answer, hintsUsed, source) {
    state.attempts.push({
      question_id: question.id,
      answer,
      is_correct: isCorrect,
      time_spent_sec: timeSpentSec,
      hints_used: hintsUsed || 0,
      source: source || "practice",
      created_at: new Date().toISOString(),
    });
    const dims = [
      ["section", question.section, question.section],
      ["domain", question.domain, question.section],
      ["skill", question.skill, question.section],
      ["archetype", question.question_type_archetype, question.section],
      ["content_type", question.content_type, question.section],
    ];
    for (const [type, key, section] of dims) {
      const id = `${type}:${key}`;
      const prev = state.mastery[id] || {
        dimension_type: type,
        dimension_key: key,
        section,
        attempts: 0,
        correct: 0,
        total_time_sec: 0,
        target_time_sec: question.target_time_sec || 75,
      };
      prev.attempts += 1;
      prev.correct += isCorrect ? 1 : 0;
      prev.total_time_sec += Math.max(0, timeSpentSec);
      prev.accuracy = prev.correct / prev.attempts;
      prev.avg_time_sec = prev.total_time_sec / prev.attempts;
      const scored = masteryFrom(prev.accuracy, prev.avg_time_sec, prev.target_time_sec);
      prev.mastery_score = scored.mastery;
      prev.pacing_flag = scored.pacing;
      state.mastery[id] = prev;
    }
    if (!isCorrect) {
      const existing = state.mistakes[question.id];
      state.mistakes[question.id] = {
        question_id: question.id,
        review_stage: 0,
        next_review_at: new Date(Date.now() + 86400000).toISOString(),
        last_result: "incorrect",
        times_missed: (existing?.times_missed || 0) + 1,
        resolved: false,
      };
    }
    bumpDaily(state, isCorrect, timeSpentSec);
  }

  function reviewMistake(state, questionId, isCorrect) {
    const current = state.mistakes[questionId];
    if (!current) return;
    if (!isCorrect) {
      current.review_stage = 0;
      current.next_review_at = new Date(Date.now() + 86400000).toISOString();
      current.last_result = "incorrect";
      current.times_missed += 1;
      current.resolved = false;
      return;
    }
    const nextStage = current.review_stage + 1;
    current.review_stage = nextStage;
    current.last_result = "correct";
    if (nextStage >= REVIEW_INTERVALS_DAYS.length) {
      current.resolved = true;
      return;
    }
    current.next_review_at = new Date(Date.now() + REVIEW_INTERVALS_DAYS[nextStage] * 86400000).toISOString();
    current.resolved = false;
  }

  function rebuildStudyPlan(state) {
    const weak = Object.values(state.mastery)
      .filter((row) => ["skill", "archetype", "content_type"].includes(row.dimension_type) && row.attempts >= 1)
      .sort((a, b) => a.accuracy - b.accuracy || b.avg_time_sec - a.avg_time_sec)
      .slice(0, 8);
    const plan = [];
    let priority = 1;
    for (const row of weak) {
      const slow = row.pacing_flag === "slow";
      if (row.accuracy >= 0.8 && !slow) continue;
      const filterKey = row.dimension_type === "skill" ? "skill" : row.dimension_type === "archetype" ? "archetype" : "content_type";
      const reason = slow
        ? `Accuracy is ${Math.round(row.accuracy * 100)}% and average time is ${Math.round(row.avg_time_sec)}s versus a ${row.target_time_sec}s target.`
        : `Accuracy is ${Math.round(row.accuracy * 100)}% across ${row.attempts} question${row.attempts === 1 ? "" : "s"}.`;
      plan.push({
        id: `plan-${priority}`,
        title: `Practice ${String(row.dimension_key).replaceAll("_", " ")}`,
        reason,
        filter: { [filterKey]: row.dimension_key },
        priority: priority++,
      });
    }
    state.plan = plan;
  }

  function practiceQuestion(state, filters) {
    const recent = state.attempts.slice(-12).map((a) => a.question_id);
    const pool = allQuestions(state).filter((q) => matches(q, filters));
    const unused = pool.filter((q) => !recent.includes(q.id));
    const pick = shuffle(unused.length ? unused : pool)[0];
    return pick || null;
  }

  function filterOptions(state) {
    return allQuestions(state).map((q) => ({
      section: q.section,
      domain: q.domain,
      skill: q.skill,
      question_type_archetype: q.question_type_archetype,
      content_type: q.content_type,
      difficulty: q.difficulty,
    }));
  }

  function pickDiagnosticIds(state) {
    const ids = [];
    for (const section of ["reading_writing", "math"]) {
      for (const domain of DOMAINS[section]) {
        const picked = shuffle(allQuestions(state).filter((q) => q.section === section && q.domain === domain)).slice(0, 3);
        ids.push(...picked.map((q) => q.id));
      }
    }
    return ids;
  }

  function pickModuleIds(state, section, route, count, exclude) {
    const available = allQuestions(state).filter((q) => q.section === section && !exclude.includes(q.id));
    const prefer = (pool) => shuffle(pool).slice(0, count).map((q) => q.id);
    if (route === "easier") {
      const easy = available.filter((q) => q.difficulty !== "hard" && q.module_pool !== "harder");
      return prefer(easy.length >= count ? easy : available);
    }
    if (route === "harder") {
      const hard = available.filter((q) => q.difficulty !== "easy" && q.module_pool !== "easier");
      return prefer(hard.length >= count ? hard : available);
    }
    const mixed = available.filter((q) => q.module_pool !== "easier" && q.module_pool !== "harder");
    const source = mixed.length >= count ? mixed : available;
    const take = Math.max(1, Math.floor(count / 3));
    const ids = [
      ...prefer(source.filter((q) => q.difficulty === "easy")).slice(0, take),
      ...prefer(source.filter((q) => q.difficulty === "medium")).slice(0, take),
      ...prefer(source.filter((q) => q.difficulty === "hard")).slice(0, take),
    ];
    if (ids.length < count) {
      ids.push(...prefer(source.filter((q) => !ids.includes(q.id))).slice(0, count - ids.length));
    }
    return ids.slice(0, count);
  }

  function createModule(session, section, moduleNumber, route, questionIds, timeLimit) {
    const mod = {
      id: store.uid(),
      section,
      module_number: moduleNumber,
      route,
      time_limit_sec: timeLimit,
      time_remaining_sec: timeLimit,
      status: "in_progress",
      question_ids: questionIds,
      responses: {},
    };
    for (const qid of questionIds) {
      mod.responses[qid] = { question_id: qid, answer: null, flagged: false, eliminated_choices: [], time_spent_sec: 0, is_correct: null };
    }
    session.modules.push(mod);
    return mod;
  }

  function currentModule(session) {
    return session.modules.find((m) => m.status === "in_progress") || session.modules[session.modules.length - 1] || null;
  }

  function sessionPayload(state, session, reveal) {
    const mod = currentModule(session);
    const questions = (mod?.question_ids || []).map((id) => publicQuestion(findQuestion(state, id), reveal || session.status === "completed"));
    return {
      session: {
        id: session.id,
        mode: session.mode,
        status: session.status,
        current_section: session.current_section,
        current_module: session.current_module,
        rw_module2_route: session.rw_module2_route,
        math_module2_route: session.math_module2_route,
        rw_score: session.rw_score,
        math_score: session.math_score,
        total_score: session.total_score,
      },
      currentModule: mod
        ? {
            id: mod.id,
            section: mod.section,
            module_number: mod.module_number,
            route: mod.route,
            time_remaining_sec: mod.time_remaining_sec,
            question_ids: mod.question_ids,
            status: mod.status,
          }
        : null,
      questions,
      responses: mod ? Object.values(mod.responses) : [],
    };
  }

  function startSession(state, mode) {
    const existing = Object.values(state.sessions).find((s) => s.mode === mode && s.status === "in_progress");
    if (existing) return sessionPayload(state, existing, false);
    const session = {
      id: store.uid(),
      mode,
      status: "in_progress",
      current_section: "reading_writing",
      current_module: 1,
      rw_module2_route: null,
      math_module2_route: null,
      rw_score: null,
      math_score: null,
      total_score: null,
      started_at: new Date().toISOString(),
      completed_at: null,
      modules: [],
    };
    if (mode === "diagnostic") {
      const ids = pickDiagnosticIds(state);
      createModule(session, "reading_writing", 1, "diagnostic", ids, ids.length * 80);
    } else {
      const ids = pickModuleIds(state, "reading_writing", "mixed", 16, []);
      createModule(session, "reading_writing", 1, "mixed", ids, 32 * 60);
    }
    state.sessions[session.id] = session;
    return sessionPayload(state, session, false);
  }

  function saveResponse(state, sessionId, patch) {
    const session = state.sessions[sessionId];
    if (!session || session.status !== "in_progress") throw new Error("Session is not active");
    const mod = currentModule(session);
    if (!mod) throw new Error("Session is not active");
    if (patch.questionId) {
      if (!mod.question_ids.includes(patch.questionId)) throw new Error("Question is not in the current module");
      const row = mod.responses[patch.questionId];
      if (patch.answer != null) row.answer = patch.answer;
      if (typeof patch.flagged === "boolean") row.flagged = patch.flagged;
      if (Array.isArray(patch.eliminated)) row.eliminated_choices = patch.eliminated;
      if (typeof patch.timeSpentSec === "number") row.time_spent_sec = Math.max(row.time_spent_sec, patch.timeSpentSec);
    }
    if (typeof patch.timeRemainingSec === "number") mod.time_remaining_sec = Math.max(0, patch.timeRemainingSec);
    return sessionPayload(state, session, false);
  }

  function gradeModule(state, session, mod) {
    let correct = 0;
    for (const qid of mod.question_ids) {
      const question = findQuestion(state, qid);
      const response = mod.responses[qid];
      if (!question || !response) continue;
      const isCorrect = answersMatch(response.answer || "", question.correct_answer, question.format);
      response.is_correct = isCorrect;
      if (isCorrect) correct += 1;
      recordAttempt(state, question, isCorrect, response.time_spent_sec || question.target_time_sec, response.answer, 0, session.mode);
    }
    return { correct, total: mod.question_ids.length };
  }

  function sectionScore(state, session, section, diagnostic, harderRoute) {
    let total = 0;
    let correct = 0;
    for (const mod of session.modules) {
      if (mod.section !== section && !(session.mode === "diagnostic" && findQuestion(state, mod.question_ids[0])?.section === section)) {
        // diagnostic stores both sections in one module
      }
      for (const qid of mod.question_ids) {
        const q = findQuestion(state, qid);
        if (!q || q.section !== section) continue;
        total += 1;
        if (mod.responses[qid]?.is_correct) correct += 1;
      }
    }
    return estimateSectionScore({ correct, total, harderRoute, diagnostic });
  }

  function submitModule(state, sessionId) {
    const session = state.sessions[sessionId];
    if (!session || session.status !== "in_progress") throw new Error("Session is not active");
    const current = currentModule(session);
    current.status = "submitted";
    const grade = gradeModule(state, session, current);

    if (session.mode === "diagnostic") {
      const rw = sectionScore(state, session, "reading_writing", true, null);
      const math = sectionScore(state, session, "math", true, null);
      session.status = "completed";
      session.completed_at = new Date().toISOString();
      session.rw_score = rw;
      session.math_score = math;
      session.total_score = rw + math;
      state.user.diagnostic_completed = true;
      rebuildStudyPlan(state);
      return sessionPayload(state, session, true);
    }

    const used = session.modules.flatMap((m) => m.question_ids);
    if (current.section === "reading_writing" && current.module_number === 1) {
      const route = routeModule2(grade.correct, grade.total);
      session.rw_module2_route = route;
      session.current_module = 2;
      createModule(session, "reading_writing", 2, route, pickModuleIds(state, "reading_writing", route, 16, used), 32 * 60);
      return sessionPayload(state, session, false);
    }
    if (current.section === "reading_writing" && current.module_number === 2) {
      session.current_section = "math";
      session.current_module = 1;
      createModule(session, "math", 1, "mixed", pickModuleIds(state, "math", "mixed", 14, used), 35 * 60);
      return sessionPayload(state, session, false);
    }
    if (current.section === "math" && current.module_number === 1) {
      const route = routeModule2(grade.correct, grade.total);
      session.math_module2_route = route;
      session.current_module = 2;
      createModule(session, "math", 2, route, pickModuleIds(state, "math", route, 14, used), 35 * 60);
      return sessionPayload(state, session, false);
    }

    const rw = sectionScore(state, session, "reading_writing", false, session.rw_module2_route === "harder");
    const math = sectionScore(state, session, "math", false, session.math_module2_route === "harder");
    session.status = "completed";
    session.completed_at = new Date().toISOString();
    session.rw_score = rw;
    session.math_score = math;
    session.total_score = rw + math;
    rebuildStudyPlan(state);
    return sessionPayload(state, session, true);
  }

  function sessionReport(state, sessionId) {
    const session = state.sessions[sessionId];
    if (!session) return null;
    const breakdown = {};
    const add = (key, q, correct, time) => {
      breakdown[key] ??= { attempts: 0, correct: 0, time: 0, target: 0 };
      breakdown[key].attempts += 1;
      breakdown[key].correct += correct ? 1 : 0;
      breakdown[key].time += time;
      breakdown[key].target += q.target_time_sec;
    };
    const responses = [];
    for (const mod of session.modules) {
      for (const qid of mod.question_ids) {
        const q = findQuestion(state, qid);
        const r = mod.responses[qid];
        if (!q || !r) continue;
        responses.push({ ...r, section: q.section });
        add(`domain:${q.domain}`, q, Boolean(r.is_correct), r.time_spent_sec);
        add(`skill:${q.skill}`, q, Boolean(r.is_correct), r.time_spent_sec);
        add(`archetype:${q.question_type_archetype}`, q, Boolean(r.is_correct), r.time_spent_sec);
        add(`content:${q.content_type}`, q, Boolean(r.is_correct), r.time_spent_sec);
        add(`section:${q.section}`, q, Boolean(r.is_correct), r.time_spent_sec);
      }
    }
    return { ...sessionPayload(state, session, true), responses, breakdown };
  }

  function dashboard(state) {
    const day = todayKey();
    const due = Object.values(state.mistakes).filter((m) => !m.resolved && new Date(m.next_review_at) <= new Date()).length;
    const nextBlock = [...state.blocks]
      .filter((b) => new Date(b.ends_at) >= new Date())
      .sort((a, b) => new Date(a.starts_at) - new Date(b.starts_at))[0] || null;
    return {
      user: { ...state.user, google_connected: Boolean(state.user.google_connected) },
      today: state.daily[day] || { questions_answered: 0, questions_correct: 0, minutes_studied: 0, goal_met: false },
      mastery: Object.values(state.mastery),
      dueMistakes: due,
      plan: state.plan,
      sessions: Object.values(state.sessions)
        .sort((a, b) => String(b.started_at).localeCompare(String(a.started_at)))
        .slice(0, 5)
        .map((s) => ({ id: s.id, mode: s.mode, status: s.status, total_score: s.total_score })),
      bankSize: allQuestions(state).length,
      khan: state.khan,
      nextBlock,
      scores: state.scores,
      simulated: false,
    };
  }

  function mistakesPayload(state) {
    const items = Object.values(state.mistakes).map((m) => {
      const q = findQuestion(state, m.question_id);
      return { ...m, skill: q?.skill || "", domain: q?.domain || "" };
    });
    const due = items
      .filter((m) => !m.resolved && new Date(m.next_review_at) <= new Date())
      .map((m) => publicQuestion(findQuestion(state, m.question_id), false))
      .filter(Boolean);
    return { items, due };
  }

  function latestCompleted(state) {
    return Object.values(state.sessions)
      .filter((s) => s.status === "completed")
      .sort((a, b) => String(b.completed_at).localeCompare(String(a.completed_at)))[0] || null;
  }

  global.NorthstarEngine = {
    setBank,
    allQuestions,
    findQuestion,
    publicQuestion,
    practiceQuestion,
    filterOptions,
    recordAttempt,
    reviewMistake,
    rebuildStudyPlan,
    startSession,
    saveResponse,
    submitModule,
    sessionPayload,
    sessionReport,
    dashboard,
    mistakesPayload,
    latestCompleted,
    answersMatch,
  };
})(window);
