(function (global) {
  const store = global.NorthstarStore;
  const DEFAULT_API = "https://northstar-sat-api.avarshah.workers.dev";
  const SETUP_MESSAGE = "Tutor and sync are not set up yet. Your practice still saves in this browser.";

  function apiBase() {
    const params = new URLSearchParams(location.search);
    const override = params.get("api") || localStorage.getItem("northstar-api-base");
    if (params.get("api")) {
      try { localStorage.setItem("northstar-api-base", params.get("api")); } catch { /* ignore */ }
    }
    return (override || DEFAULT_API).replace(/\/$/, "");
  }

  async function request(path, options = {}) {
    const headers = Object.assign({ "content-type": "application/json" }, options.headers || {});
    headers.authorization = `Bearer ${store.token()}`;
    const res = await fetch(`${apiBase()}${path}`, { ...options, headers, cache: "no-store" });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(json.error || SETUP_MESSAGE);
      err.status = res.status;
      err.payload = json;
      throw err;
    }
    return json;
  }

  async function probe() {
    try {
      const res = await fetch(`${apiBase()}/api/health`, { cache: "no-store" });
      if (!res.ok) return { ok: false, message: SETUP_MESSAGE };
      return { ok: true, ...(await res.json()) };
    } catch {
      return { ok: false, message: SETUP_MESSAGE };
    }
  }

  async function syncState(state) {
    try {
      return await request("/api/sync", { method: "POST", body: JSON.stringify({ state: redactForSync(state) }) });
    } catch {
      return null;
    }
  }

  function redactForSync(state) {
    return {
      user: {
        display_name: state.user.display_name,
        phone: state.user.phone,
        grade: state.user.grade,
        target_score: state.user.target_score,
        test_date: state.user.test_date,
        daily_goal: state.user.daily_goal,
        onboarding_completed: state.user.onboarding_completed,
        onboarding_step: state.user.onboarding_step,
        khan_username: state.user.khan_username,
        diagnostic_completed: state.user.diagnostic_completed,
      },
      scores: state.scores,
      khan: state.khan,
      blocks: state.blocks,
      pages: state.pages,
      savedAt: state.savedAt,
    };
  }

  global.NorthstarApi = { apiBase, request, probe, syncState, SETUP_MESSAGE, DEFAULT_API };
})(window);
