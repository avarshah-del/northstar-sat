(function (global) {
  const KEY = "northstar-sat-state-v1";
  const TOKEN_KEY = "northstar-sat-token";

  function uid() {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  }

  function emptyState() {
    return {
      user: {
        display_name: "Student",
        phone: "",
        grade: "",
        target_score: null,
        test_date: "",
        daily_goal: 20,
        current_streak: 0,
        longest_streak: 0,
        last_activity_date: null,
        diagnostic_completed: false,
        onboarding_completed: false,
        onboarding_step: 0,
        progress_saved_at: null,
        khan_username: "",
        google_connected: false,
      },
      scores: [],
      khan: [],
      attempts: [],
      mastery: {},
      mistakes: {},
      plan: [],
      daily: {},
      sessions: {},
      blocks: [],
      imports: [],
      pages: {},
      savedAt: null,
    };
  }

  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return emptyState();
      const parsed = JSON.parse(raw);
      return { ...emptyState(), ...parsed, user: { ...emptyState().user, ...(parsed.user || {}) } };
    } catch {
      return emptyState();
    }
  }

  function write(state) {
    state.savedAt = new Date().toISOString();
    state.user.progress_saved_at = state.savedAt;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // Private mode can block localStorage.
    }
    return state.savedAt;
  }

  function token() {
    try {
      let value = localStorage.getItem(TOKEN_KEY);
      if (!value || !/^[a-f0-9]{64}$/.test(value)) {
        value = uid() + uid();
        localStorage.setItem(TOKEN_KEY, value);
      }
      return value;
    } catch {
      return uid() + uid();
    }
  }

  function readLocal(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function writeLocal(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore
    }
  }

  global.NorthstarStore = { KEY, emptyState, read, write, token, uid, readLocal, writeLocal };
})(window);
