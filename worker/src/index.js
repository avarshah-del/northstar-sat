import bank from "./bank.json";

const ALLOWED_ORIGIN = "https://avarshah-del.github.io";
const APP_HOME = "https://avarshah-del.github.io/northstar-sat/";
const DEFAULT_MODEL = "llama-3.3-70b-versatile";
const SAMPLE_REPLY =
  "Groq is not connected yet. Add a free GROQ_API_KEY from https://console.groq.com/keys, and this panel will answer with a live study coach. For now, use the hint drawer and the strategy guide, and keep the next task on your schedule.";

const SYSTEM_PROMPT = [
  "You are a Digital SAT study coach inside Northstar SAT. Give short, concrete help that keeps the student on the next scheduled task. Do not ask for phone numbers or other private contact details. Do not invent official College Board scores.",
  "Use these James Lu SAT Prep tips when they fit the question:",
  "When a problem hides a constant, replace x and y with subscripted stand-ins such as x_1 and use a tilde regression so Desmos solves for the unknown.",
  "Add a curly-brace constraint like {p > 0} when a constant must stay positive, a length, or a probability.",
  "To lock a constant that must work for every x, simulate a list: x_1 = [1...10], then keep only the value that stays fixed.",
  "For a system, regress both equations at once with brackets: [LHS1, LHS2] ~ [RHS1, RHS2].",
  "If the item gives points or a table, enter the table and regress the model that matches the family of the function.",
  "On word problems with equation choices, plug in a convenient point from the story and eliminate any equation that misses it.",
  "Run the independent-clause check first: find a subject and a main verb that does not start with to or that, or end in -ing, and watch dependent starters such as while, although, since, because, and if.",
  "Punctuation priority: colon; then period, semicolon, or comma plus FANBOYS; then an isolated comma; then a dash sandwich or parentheses; then no punctuation.",
  "Title-name rule: do not put punctuation between a title and the name that follows it, as in astronaut Buzz Aldrin.",
  "Verb flowchart: if by, as, or to sits right after the blank, consider an -ed form; use the 3-to-1 singular/plural odd-one-out; check whether the sentence already has a main verb; then match tense.",
  "Read the entire short passage to the end before you trust a choice. Digital SAT items often turn on the last sentence.",
  "When two choices both feel plausible, ask what the paragraph would look like if each one were right, then find the exact phrase that kills the stronger distractor.",
].join(" ");

const TUTOR_LIMITS = [
  { bucket: "tutor_minute", limit: 15, seconds: 60, message: "Too many tutor requests. Try again in a minute." },
  { bucket: "tutor_day", limit: 100, seconds: 86400, message: "Daily tutor limit reached. Try again tomorrow." },
];
const IMPORT_LIMITS = [{ bucket: "import_hour", limit: 5, seconds: 3600, message: "Import limit reached. Try again later." }];
const SESSION_LIMITS = [{ bucket: "session_hour", limit: 30, seconds: 3600, message: "Too many new study sessions from this network. Try again later." }];

let seeded = false;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return cors(request, new Response(null, { status: 204 }));

    try {
      await ensureSchema(env);
      await seedBank(env);
      const response = await route(request, env, url);
      return cors(request, response);
    } catch (error) {
      return cors(request, json({ error: "The study service could not complete that request." }, 500));
    }
  },
};

async function route(request, env, url) {
  if (url.pathname === "/api/health" && request.method === "GET") {
    return json({
      ok: true,
      groqConfigured: Boolean(env.GROQ_API_KEY?.trim()),
      googleConfigured: googleConfigured(env),
      model: groqModel(env),
    });
  }

  if (url.pathname === "/api/calendar/callback" && request.method === "GET") {
    return calendarCallback(request, env, url);
  }

  if (url.pathname === "/api/questions" && request.method === "GET") {
    const rows = await env.DB.prepare(
      "select id, section, domain, skill, question_type_archetype, content_type, difficulty, format, passage_html, prompt_html, table_or_svg_data, target_time_sec from questions where owner_id is null and source <> 'import'",
    ).all();
    return json({ questions: rows.results ?? [], readOnly: true });
  }

  const user = await requireUser(request, env);
  if (user instanceof Response) return user;

  if (url.pathname === "/api/me" && request.method === "GET") {
    return json({ user: publicUser(user) });
  }

  if (url.pathname === "/api/sync" && request.method === "POST") {
    return syncState(request, env, user);
  }

  if (url.pathname === "/api/tutor" && request.method === "GET") {
    return json({ provider: "groq", configured: Boolean(env.GROQ_API_KEY?.trim()), model: groqModel(env) });
  }
  if (url.pathname === "/api/tutor" && request.method === "POST") {
    return tutor(request, env, user);
  }

  if (url.pathname === "/api/import" && request.method === "POST") {
    return importQuestions(request, env, user);
  }

  if (url.pathname === "/api/calendar" && request.method === "GET") {
    const blocks = await env.DB.prepare(
      "select id, title, starts_at, ends_at, deadline_at, notes, google_event_id from study_blocks where user_id = ? order by starts_at",
    ).bind(user.id).all();
    return json({
      blocks: blocks.results ?? [],
      googleConfigured: googleConfigured(env),
      googleConnected: Boolean(user.google_connected),
      note: !googleConfigured(env)
        ? "Google Calendar is not connected yet. Study times and deadlines are saved in Northstar."
        : user.google_connected
          ? "Google Calendar is connected. New study times are added to your calendar."
          : "Connect Google Calendar to put these study times and deadlines on your calendar.",
    });
  }
  if (url.pathname === "/api/calendar" && request.method === "POST") {
    return saveBlock(request, env, user);
  }
  if (url.pathname === "/api/calendar" && request.method === "DELETE") {
    const id = url.searchParams.get("id") || "";
    await env.DB.prepare("delete from study_blocks where id = ? and user_id = ?").bind(id, user.id).run();
    return json({ ok: true });
  }
  if (url.pathname === "/api/calendar/connect" && request.method === "POST") {
    return connectCalendar(request, env, user);
  }

  if (url.pathname === "/api/onboarding" && request.method === "GET") {
    const scores = await env.DB.prepare("select exam_name, score_label, score_value, taken_on from prior_scores where user_id = ?").bind(user.id).all();
    const khan = await env.DB.prepare("select course_name, mastery_percent, source from khan_progress where user_id = ?").bind(user.id).all();
    return json({
      user: { ...publicUser(user), phone: user.phone },
      step: user.onboarding_step,
      savedAt: user.progress_saved_at,
      scores: scores.results ?? [],
      khan: khan.results ?? [],
      googleConfigured: googleConfigured(env),
      groqConfigured: Boolean(env.GROQ_API_KEY?.trim()),
    });
  }

  return json({ error: "Not found" }, 404);
}

async function requireUser(request, env) {
  const token = readToken(request);
  if (!token) return json({ error: "A study token is required." }, 401);
  const hash = await sha256(token);
  let user = await env.DB.prepare("select * from users where token_hash = ?").bind(hash).first();
  if (user) return user;
  const limited = await enforce(env, request, "new", SESSION_LIMITS, false);
  if (limited) return limited;
  const id = crypto.randomUUID();
  await env.DB.prepare("insert into users (id, token_hash) values (?, ?)").bind(id, hash).run();
  user = await env.DB.prepare("select * from users where id = ?").bind(id).first();
  return user;
}

function readToken(request) {
  const header = request.headers.get("authorization") || "";
  const bearer = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
  if (/^[a-f0-9]{64}$/.test(bearer)) return bearer;
  return null;
}

async function tutor(request, env, user) {
  const limited = await enforce(env, request, user.id, TUTOR_LIMITS, true);
  if (limited) return limited;
  const raw = await request.text();
  if (raw.length > 8000) return json({ error: "That question is too large." }, 400);
  let body = {};
  try { body = raw ? JSON.parse(raw) : {}; } catch { return json({ error: "Ask a study question." }, 400); }
  const prompt = String(body.prompt || "").trim();
  if (prompt.length < 3) return json({ error: "Ask a study question." }, 400);
  if (prompt.length > 2000) return json({ error: "Keep the question under 2,000 characters." }, 400);

  const plan = Array.isArray(body.plan) ? body.plan.map(String).slice(0, 4) : [];
  const blocks = Array.isArray(body.blocks) ? body.blocks.slice(0, 6) : [];
  const target = Number(body.target_score);
  const context = [
    Number.isFinite(target) ? `Target score: ${target}` : "",
    plan.length ? `Pending study tasks: ${plan.join("; ")}` : "",
    blocks.length
      ? `Upcoming study times: ${blocks.map((block) => `${block.title || "Study"} at ${block.starts_at || ""}${block.deadline_at ? ` deadline ${block.deadline_at}` : ""}`).join("; ")}`
      : "No study times are scheduled yet.",
    `Student question: ${stripPersonal(prompt)}`,
  ].filter(Boolean).join("\n");

  if (containsPersonal(context)) {
    return json({ error: "Leave phone numbers and personal contact details out of tutor questions." }, 400);
  }

  const reply = await askGroq(env, context);
  return json(reply);
}

function stripPersonal(text) {
  return String(text)
    .replace(/\+?\d[\d\s().-]{6,}\d/g, "[removed]")
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[removed]");
}

function containsPersonal(text) {
  return /\+?\d[\d\s().-]{6,}\d/.test(text) || /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text);
}

async function askGroq(env, prompt) {
  const key = env.GROQ_API_KEY?.trim() || "";
  if (!key) return { sample: true, text: SAMPLE_REPLY };
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: groqModel(env),
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt.slice(0, 2000) },
      ],
    }),
  });
  if (!response.ok) return { sample: false, text: "Groq could not answer just now. Try again in a moment." };
  const payload = await response.json();
  const text = payload?.choices?.[0]?.message?.content?.trim() || "Groq returned an empty reply.";
  return { sample: false, text };
}

function groqModel(env) {
  const override = env.GROQ_MODEL?.trim() || "";
  return /^[A-Za-z0-9._:-]{1,80}$/.test(override) ? override : DEFAULT_MODEL;
}

async function syncState(request, env, user) {
  const raw = await request.text();
  if (raw.length > 100000) return json({ error: "Saved progress is too large." }, 400);
  let body = {};
  try { body = raw ? JSON.parse(raw) : {}; } catch { return json({ error: "Progress could not be saved." }, 400); }
  const incoming = body.state && typeof body.state === "object" ? body.state : {};
  const profile = incoming.user || {};
  await env.DB.prepare(
    `update users set
      display_name = coalesce(?, display_name),
      phone = coalesce(?, phone),
      grade = coalesce(?, grade),
      target_score = coalesce(?, target_score),
      test_date = coalesce(?, test_date),
      daily_goal = coalesce(?, daily_goal),
      khan_username = coalesce(?, khan_username),
      onboarding_completed = coalesce(?, onboarding_completed),
      onboarding_step = coalesce(?, onboarding_step),
      diagnostic_completed = coalesce(?, diagnostic_completed),
      progress_saved_at = datetime('now')
     where id = ?`,
  ).bind(
    cleanText(profile.display_name, 80),
    cleanText(profile.phone, 30),
    cleanText(profile.grade, 40),
    Number.isFinite(Number(profile.target_score)) ? Number(profile.target_score) : null,
    cleanText(profile.test_date, 10),
    Number.isFinite(Number(profile.daily_goal)) ? Number(profile.daily_goal) : null,
    cleanText(profile.khan_username, 40),
    profile.onboarding_completed == null ? null : profile.onboarding_completed ? 1 : 0,
    Number.isFinite(Number(profile.onboarding_step)) ? Number(profile.onboarding_step) : null,
    profile.diagnostic_completed == null ? null : profile.diagnostic_completed ? 1 : 0,
    user.id,
  ).run();

  if (Array.isArray(incoming.scores)) {
    await env.DB.prepare("delete from prior_scores where user_id = ?").bind(user.id).run();
    for (const score of incoming.scores.slice(0, 12)) {
      const exam = cleanText(score.exam_name, 40);
      const value = cleanText(score.score_value, 40);
      if (!exam || !value) continue;
      await env.DB.prepare(
        "insert into prior_scores (id, user_id, exam_name, score_label, score_value, taken_on) values (?, ?, ?, ?, ?, ?)",
      ).bind(crypto.randomUUID(), user.id, exam, cleanText(score.score_label, 40) || "Score", value, cleanText(score.taken_on, 10)).run();
    }
  }

  if (Array.isArray(incoming.khan)) {
    for (const course of incoming.khan.slice(0, 8)) {
      const name = cleanText(course.course_name, 80);
      if (!name) continue;
      await env.DB.prepare(
        `insert into khan_progress (user_id, course_name, mastery_percent, source, updated_at)
         values (?, ?, ?, ?, datetime('now'))
         on conflict(user_id, course_name) do update set mastery_percent = excluded.mastery_percent, source = excluded.source, updated_at = datetime('now')`,
      ).bind(user.id, name, Math.max(0, Math.min(100, Number(course.mastery_percent || 0))), cleanText(course.source, 20) || "student").run();
    }
  }

  if (Array.isArray(incoming.blocks)) {
    await env.DB.prepare("delete from study_blocks where user_id = ?").bind(user.id).run();
    for (const block of incoming.blocks.slice(0, 80)) {
      if (!block?.title || !block?.starts_at || !block?.ends_at) continue;
      await env.DB.prepare(
        "insert into study_blocks (id, user_id, title, starts_at, ends_at, deadline_at, notes, google_event_id) values (?, ?, ?, ?, ?, ?, ?, ?)",
      ).bind(block.id || crypto.randomUUID(), user.id, cleanText(block.title, 120), block.starts_at, block.ends_at, block.deadline_at || null, cleanText(block.notes, 500), block.google_event_id || null).run();
    }
  }

  await env.DB.prepare(
    `insert into user_snapshots (user_id, state, saved_at) values (?, ?, datetime('now'))
     on conflict(user_id) do update set state = excluded.state, saved_at = datetime('now')`,
  ).bind(user.id, JSON.stringify({ scores: incoming.scores || [], khan: incoming.khan || [], pages: incoming.pages || {} })).run();

  return json({ ok: true, savedAt: new Date().toISOString() });
}

async function importQuestions(request, env, user) {
  const limited = await enforce(env, request, user.id, IMPORT_LIMITS, true);
  if (limited) return limited;
  const raw = await request.text();
  if (raw.length > 1500000) return json({ error: "Import is too large" }, 400);
  let body = {};
  try { body = raw ? JSON.parse(raw) : {}; } catch { return json({ error: "JSON could not be parsed" }, 400); }
  const items = Array.isArray(body) ? body : Array.isArray(body.items) ? body.items : [];
  if (!items.length) return json({ error: "No questions found" }, 400);
  if (items.length > 250) return json({ error: "Import is limited to 250 questions" }, 400);

  let inserted = 0;
  const errors = [];
  for (const [index, item] of items.entries()) {
    const key = String(item.id || `imp-${index + 1}`).replace(/[^A-Za-z0-9._:-]/g, "-").slice(0, 60);
    const shared = await env.DB.prepare("select id from questions where id = ? and owner_id is null").bind(key).first();
    if (shared) {
      errors.push(`Item ${index + 1}: ${key} belongs to the shared question bank and cannot be replaced`);
      continue;
    }
    if (!item.section || !item.domain || !item.skill || !item.prompt_html || !item.correct_answer || !item.overall_explanation) {
      errors.push(`Item ${index + 1}: missing required fields`);
      continue;
    }
    const id = `p:${user.id}:${key}`.slice(0, 120);
    await env.DB.prepare(
      `insert into questions (
        id, section, domain, skill, question_type_archetype, content_type, difficulty, format,
        passage_html, prompt_html, table_or_svg_data, correct_answer, overall_explanation, hints,
        james_lu_tip, target_time_sec, module_pool, source, owner_id, import_key
      ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'import', ?, ?)
      on conflict(id) do update set
        prompt_html = excluded.prompt_html,
        passage_html = excluded.passage_html,
        overall_explanation = excluded.overall_explanation,
        correct_answer = excluded.correct_answer
      where questions.owner_id = ?`,
    ).bind(
      id, item.section, item.domain, item.skill, item.question_type_archetype || "imported", item.content_type || "word_problem",
      item.difficulty || "medium", item.format || "mcq", item.passage_html || null, item.prompt_html, item.table_or_svg_data || null,
      item.correct_answer, item.overall_explanation, JSON.stringify(item.hints || []), item.james_lu_tip || null,
      item.target_time_sec || 75, item.module_pool || "any", user.id, key, user.id,
    ).run();
    inserted += 1;
  }
  return json({ inserted, errors });
}

async function saveBlock(request, env, user) {
  const body = await request.json().catch(() => ({}));
  const title = cleanText(body.title, 120);
  const starts = parseWhen(body.starts_at);
  const ends = parseWhen(body.ends_at);
  const deadline = parseWhen(body.deadline_at);
  if (!title || !starts || !ends) return json({ error: "Add a title, start time, and end time." }, 400);
  if (new Date(ends) <= new Date(starts)) return json({ error: "End time must be after the start time." }, 400);
  let googleEventId = null;
  let calendarNote = "";
  if (user.google_connected && googleConfigured(env) && user.google_refresh_token) {
    try {
      googleEventId = await createGoogleEvent(env, user.google_refresh_token, {
        title, startsAt: starts, endsAt: ends, deadlineAt: deadline, notes: cleanText(body.notes, 500),
      });
    } catch {
      calendarNote = "Saved in Northstar. Google Calendar could not add the event just now.";
    }
  }
  const id = crypto.randomUUID();
  await env.DB.prepare(
    "insert into study_blocks (id, user_id, title, starts_at, ends_at, deadline_at, notes, google_event_id) values (?, ?, ?, ?, ?, ?, ?, ?)",
  ).bind(id, user.id, title, starts, ends, deadline, cleanText(body.notes, 500), googleEventId).run();
  return json({ block: { id, title, starts_at: starts, ends_at: ends, deadline_at: deadline, notes: body.notes || null, google_event_id: googleEventId }, calendarNote });
}

async function connectCalendar(request, env, user) {
  if (!googleConfigured(env)) {
    return json({ sample: true, error: "Google Calendar credentials are not added yet. Study times still save in Northstar." }, 409);
  }
  const origin = request.headers.get("origin") || "";
  if (!originAllowed(origin, request)) return json({ error: "Calendar connect must start from the Northstar app." }, 400);
  const redirectUri = `${new URL(request.url).origin}/api/calendar/callback`;
  const state = hex(24);
  await env.DB.prepare("delete from oauth_states where created_at < datetime('now', '-15 minutes')").run();
  await env.DB.prepare("insert into oauth_states (state, user_id, redirect_uri) values (?, ?, ?)").bind(state, user.id, redirectUri).run();
  const params = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID.trim(),
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "https://www.googleapis.com/auth/calendar.events",
    access_type: "offline",
    prompt: "consent",
    state,
  });
  return json({ url: `https://accounts.google.com/o/oauth2/v2/auth?${params}` });
}

async function calendarCallback(request, env, url) {
  const code = url.searchParams.get("code") || "";
  const state = url.searchParams.get("state") || "";
  const fail = () => Response.redirect(`${APP_HOME}#/schedule?calendar=error`, 302);
  if (!googleConfigured(env) || !code || !/^[0-9a-f]{48}$/.test(state)) return fail();
  const stored = await env.DB.prepare("select user_id, redirect_uri from oauth_states where state = ?").bind(state).first();
  await env.DB.prepare("delete from oauth_states where state = ?").bind(state).run();
  if (!stored) return fail();
  try {
    const tokens = await exchangeGoogleCode(env, code, stored.redirect_uri);
    if (!tokens.refresh_token) return fail();
    const encrypted = await encryptSecret(env, tokens.refresh_token);
    await env.DB.prepare("update users set google_refresh_token = ?, google_connected = 1 where id = ?").bind(encrypted, stored.user_id).run();
    return Response.redirect(`${APP_HOME}#/schedule?calendar=connected`, 302);
  } catch {
    return fail();
  }
}

function googleConfigured(env) {
  return Boolean(env.GOOGLE_CLIENT_ID?.trim() && env.GOOGLE_CLIENT_SECRET?.trim());
}

async function exchangeGoogleCode(env, code, redirectUri) {
  const body = new URLSearchParams({
    code,
    client_id: env.GOOGLE_CLIENT_ID.trim(),
    client_secret: env.GOOGLE_CLIENT_SECRET.trim(),
    redirect_uri: redirectUri,
    grant_type: "authorization_code",
  });
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!response.ok) throw new Error("Google Calendar authorization failed");
  return response.json();
}

async function createGoogleEvent(env, encryptedRefreshToken, opts) {
  const refresh = await decryptSecret(env, encryptedRefreshToken);
  const body = new URLSearchParams({
    refresh_token: refresh,
    client_id: env.GOOGLE_CLIENT_ID.trim(),
    client_secret: env.GOOGLE_CLIENT_SECRET.trim(),
    grant_type: "refresh_token",
  });
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!tokenRes.ok) throw new Error("refresh failed");
  const tokenJson = await tokenRes.json();
  const response = await fetch("https://www.googleapis.com/calendar/v3/calendars/primary/events", {
    method: "POST",
    headers: { authorization: `Bearer ${tokenJson.access_token}`, "content-type": "application/json" },
    body: JSON.stringify({
      summary: opts.title,
      description: [opts.notes || "", opts.deadlineAt ? `Deadline: ${opts.deadlineAt}` : "", "Created by Northstar SAT"].filter(Boolean).join("\n"),
      start: { dateTime: opts.startsAt },
      end: { dateTime: opts.endsAt },
    }),
  });
  if (!response.ok) throw new Error("event failed");
  const created = await response.json();
  return created.id || null;
}

async function encryptSecret(env, plain) {
  const key = await runtimeKey(env);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cryptoKey = await crypto.subtle.importKey("raw", key, "AES-GCM", false, ["encrypt"]);
  const encrypted = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, cryptoKey, new TextEncoder().encode(plain)));
  return `${toHex(iv)}.${toHex(encrypted)}`;
}

async function decryptSecret(env, payload) {
  const [ivHex, dataHex] = payload.split(".");
  const key = await runtimeKey(env);
  const cryptoKey = await crypto.subtle.importKey("raw", key, "AES-GCM", false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromHex(ivHex) }, cryptoKey, fromHex(dataHex));
  return new TextDecoder().decode(plain);
}

async function runtimeKey(env) {
  const existing = await env.DB.prepare("select value from app_runtime_secrets where name = ?").bind("token_key").first();
  if (existing?.value) return fromHex(existing.value);
  const value = toHex(crypto.getRandomValues(new Uint8Array(32)));
  await env.DB.prepare("insert or ignore into app_runtime_secrets (name, value) values (?, ?)").bind("token_key", value).run();
  const stored = await env.DB.prepare("select value from app_runtime_secrets where name = ?").bind("token_key").first();
  return fromHex(stored.value);
}

async function enforce(env, request, userId, limits, includeUser) {
  await env.DB.prepare("delete from rate_limit_events where created_at < datetime('now', '-2 days')").run();
  const ip = clientIp(request);
  const subjects = includeUser ? [`user:${userId}`, `ip:${ip}`] : [`ip:${ip}`];
  for (const window of limits) {
    for (const subject of subjects) {
      const retry = await hit(env, window.bucket, subject, window.seconds, window.limit);
      if (retry != null) {
        return json({ error: window.message }, 429, { "retry-after": String(retry) });
      }
    }
  }
  return null;
}

async function hit(env, bucket, subject, seconds, limit) {
  const recent = await env.DB.prepare(
    `select count(*) as n, min(created_at) as oldest from rate_limit_events
     where bucket = ? and subject = ? and created_at > datetime('now', ?)`,
  ).bind(bucket, subject, `-${seconds} seconds`).first();
  const count = Number(recent?.n || 0);
  if (count >= limit) {
    const oldest = recent?.oldest ? new Date(recent.oldest + "Z").getTime() : Date.now();
    return Math.max(1, Math.ceil((oldest + seconds * 1000 - Date.now()) / 1000));
  }
  await env.DB.prepare("insert into rate_limit_events (id, bucket, subject) values (?, ?, ?)").bind(crypto.randomUUID(), bucket, subject).run();
  return null;
}

async function ensureSchema(env) {
  const row = await env.DB.prepare("select name from sqlite_master where type = 'table' and name = 'users'").first();
  if (row) return;
  const statements = SCHEMA.split(/;\s*\n/).map((part) => part.trim()).filter(Boolean);
  for (const statement of statements) {
    await env.DB.prepare(statement).run();
  }
  const extra = [
    `create table if not exists daily_activity (
      user_id text not null, activity_date text not null, questions_answered integer not null default 0,
      questions_correct integer not null default 0, minutes_studied integer not null default 0,
      goal_met integer not null default 0, primary key (user_id, activity_date))`,
    `create table if not exists test_sessions (
      id text primary key, user_id text not null, mode text not null, status text not null default 'in_progress',
      current_section text, current_module integer, rw_module2_route text, math_module2_route text,
      rw_score integer, math_score integer, total_score integer, started_at text not null default (datetime('now')), completed_at text)`,
    `create table if not exists test_modules (
      id text primary key, session_id text not null, section text not null, module_number integer not null,
      route text not null, time_limit_sec integer not null, time_remaining_sec integer not null,
      status text not null default 'in_progress', question_ids text not null default '[]',
      started_at text not null default (datetime('now')), submitted_at text)`,
    `create table if not exists test_responses (
      session_id text not null, module_id text not null, question_id text not null, answer text, is_correct integer,
      flagged integer not null default 0, eliminated_choices text not null default '[]', time_spent_sec integer not null default 0,
      answered_at text, primary key (module_id, question_id))`,
    `create table if not exists user_skill_mastery (
      user_id text not null, dimension_type text not null, dimension_key text not null, section text,
      attempts integer not null default 0, correct integer not null default 0, total_time_sec integer not null default 0,
      avg_time_sec real not null default 0, target_time_sec integer not null default 75, accuracy real not null default 0,
      mastery_score real not null default 0, pacing_flag text not null default 'on_pace',
      updated_at text not null default (datetime('now')), primary key (user_id, dimension_type, dimension_key))`,
    `create table if not exists mistake_queue (
      user_id text not null, question_id text not null, review_stage integer not null default 0, next_review_at text not null,
      last_result text, times_missed integer not null default 1, resolved integer not null default 0,
      updated_at text not null default (datetime('now')), primary key (user_id, question_id))`,
    `create table if not exists study_plan_items (
      id text primary key, user_id text not null, title text not null, reason text not null, filter text not null default '{}',
      priority integer not null default 1, status text not null default 'pending', created_at text not null default (datetime('now')))`,
    `create table if not exists practice_attempts (
      id text primary key, user_id text not null, question_id text not null, answer text, is_correct integer not null,
      time_spent_sec integer not null default 0, hints_used integer not null default 0, source text not null default 'practice',
      created_at text not null default (datetime('now')))`,
    `create table if not exists page_progress (
      user_id text not null, page text not null, state text not null default '{}', saved_at text not null default (datetime('now')),
      primary key (user_id, page))`,
  ];
  for (const statement of extra) await env.DB.prepare(statement).run();
}

async function seedBank(env) {
  if (seeded) return;
  const count = await env.DB.prepare("select count(*) as n from questions where owner_id is null").first();
  if (Number(count?.n || 0) > 0) {
    seeded = true;
    return;
  }
  for (const q of bank) {
    await env.DB.prepare(
      `insert or ignore into questions (
        id, section, domain, skill, question_type_archetype, content_type, difficulty, format,
        passage_html, prompt_html, table_or_svg_data, correct_answer, overall_explanation, hints,
        james_lu_tip, target_time_sec, module_pool, source, owner_id
      ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'seed', null)`,
    ).bind(
      q.id, q.section, q.domain, q.skill, q.question_type_archetype, q.content_type, q.difficulty, q.format,
      q.passage_html || null, q.prompt_html, q.table_or_svg_data || null, q.correct_answer, q.overall_explanation,
      JSON.stringify(q.hints || []), q.james_lu_tip || null, q.target_time_sec || 75, q.module_pool || "any",
    ).run();
    for (const choice of q.choices || []) {
      await env.DB.prepare(
        "insert or ignore into question_choices (question_id, label, content_html, explanation, is_correct) values (?, ?, ?, ?, ?)",
      ).bind(q.id, choice.label, choice.content_html, choice.explanation, choice.is_correct ? 1 : 0).run();
    }
  }
  seeded = true;
}

function publicUser(user) {
  return {
    id: user.id,
    display_name: user.display_name,
    daily_goal: user.daily_goal,
    current_streak: user.current_streak,
    longest_streak: user.longest_streak,
    diagnostic_completed: Boolean(user.diagnostic_completed),
    grade: user.grade,
    target_score: user.target_score,
    test_date: user.test_date,
    onboarding_completed: Boolean(user.onboarding_completed),
    onboarding_step: user.onboarding_step,
    progress_saved_at: user.progress_saved_at,
    khan_username: user.khan_username,
    google_connected: Boolean(user.google_connected),
  };
}

function cors(request, response) {
  const origin = request.headers.get("origin") || "";
  const headers = new Headers(response.headers);
  headers.set("cache-control", "private, no-store");
  if (originAllowed(origin, request)) {
    headers.set("access-control-allow-origin", origin);
    headers.set("vary", "Origin");
    headers.set("access-control-allow-headers", "authorization, content-type");
    headers.set("access-control-allow-methods", "GET, POST, PATCH, DELETE, OPTIONS");
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function originAllowed(origin, request) {
  if (origin === ALLOWED_ORIGIN) return true;
  const host = new URL(request.url).hostname;
  if ((host === "localhost" || host === "127.0.0.1") && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
    return true;
  }
  return false;
}

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", ...extra },
  });
}

function clientIp(request) {
  const forwarded = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "";
  return (forwarded.split(",")[0] || "unknown").trim().slice(0, 80);
}

function cleanText(value, max) {
  if (value == null) return null;
  const text = String(value).trim().slice(0, max);
  return text || null;
}

function parseWhen(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

async function sha256(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return toHex(new Uint8Array(digest));
}

function hex(bytes) {
  return toHex(crypto.getRandomValues(new Uint8Array(bytes)));
}

function toHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function fromHex(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

const SCHEMA = `
create table if not exists users (
  id text primary key,
  token_hash text not null unique,
  display_name text not null default 'Student',
  phone text,
  grade text,
  target_score integer,
  test_date text,
  daily_goal integer not null default 20,
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  last_activity_date text,
  diagnostic_completed integer not null default 0,
  onboarding_completed integer not null default 0,
  onboarding_step integer not null default 0,
  progress_saved_at text,
  khan_username text,
  google_refresh_token text,
  google_connected integer not null default 0,
  created_at text not null default (datetime('now'))
);
create table if not exists questions (
  id text primary key,
  section text not null,
  domain text not null,
  skill text not null,
  question_type_archetype text not null,
  content_type text not null,
  difficulty text not null,
  format text not null,
  passage_html text,
  prompt_html text not null,
  table_or_svg_data text,
  correct_answer text not null,
  overall_explanation text not null,
  hints text not null default '[]',
  james_lu_tip text,
  target_time_sec integer not null default 75,
  module_pool text not null default 'any',
  source text not null default 'seed',
  owner_id text,
  import_key text,
  created_at text not null default (datetime('now'))
);
create table if not exists question_choices (
  question_id text not null,
  label text not null,
  content_html text not null,
  explanation text not null,
  is_correct integer not null default 0,
  primary key (question_id, label)
);
create table if not exists prior_scores (
  id text primary key,
  user_id text not null,
  exam_name text not null,
  score_label text not null,
  score_value text not null,
  taken_on text,
  created_at text not null default (datetime('now'))
);
create table if not exists khan_progress (
  user_id text not null,
  course_name text not null,
  mastery_percent integer not null default 0,
  source text not null default 'student',
  updated_at text not null default (datetime('now')),
  primary key (user_id, course_name)
);
create table if not exists study_blocks (
  id text primary key,
  user_id text not null,
  title text not null,
  starts_at text not null,
  ends_at text not null,
  deadline_at text,
  notes text,
  google_event_id text,
  created_at text not null default (datetime('now'))
);
create table if not exists oauth_states (
  state text primary key,
  user_id text not null,
  redirect_uri text not null,
  created_at text not null default (datetime('now'))
);
create table if not exists user_snapshots (
  user_id text primary key,
  state text not null,
  saved_at text not null default (datetime('now'))
);
create table if not exists rate_limit_events (
  id text primary key,
  bucket text not null,
  subject text not null,
  created_at text not null default (datetime('now'))
);
create table if not exists app_runtime_secrets (
  name text primary key,
  value text not null,
  created_at text not null default (datetime('now'))
);
`;
