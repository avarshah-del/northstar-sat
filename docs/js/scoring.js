(function (global) {
  function clampScore(value) {
    const rounded = Math.round(value / 10) * 10;
    return Math.max(200, Math.min(800, rounded));
  }

  function estimateSectionScore(opts) {
    if (opts.total <= 0) return 200;
    const accuracy = Math.max(0, Math.min(1, opts.correct / opts.total));
    if (opts.diagnostic || opts.harderRoute === null) {
      return clampScore(200 + Math.round(accuracy * 600));
    }
    if (opts.harderRoute) return clampScore(430 + Math.round(accuracy * 370));
    return clampScore(200 + Math.round(accuracy * 430));
  }

  function routeModule2(correct, total) {
    if (total <= 0) return "easier";
    return correct / total >= 0.6 ? "harder" : "easier";
  }

  function masteryFrom(accuracy, avgTime, target) {
    const paceRatio = target > 0 ? avgTime / target : 1;
    const pacing = paceRatio > 1.25 ? "slow" : paceRatio < 0.55 && accuracy < 0.7 ? "rushed" : "on_pace";
    const paceScore = pacing === "on_pace" ? 1 : pacing === "slow" ? 0.75 : 0.7;
    const mastery = Math.round(accuracy * 80 + paceScore * 20);
    return { mastery, pacing };
  }

  function parseNumeric(raw) {
    const value = String(raw || "").trim().replaceAll(",", "").replaceAll(" ", "");
    if (!value) return null;
    if (/^-?\d+(\.\d+)?$/.test(value) || /^-?\.\d+$/.test(value)) {
      const n = Number(value);
      return Number.isFinite(n) ? n : null;
    }
    const frac = value.match(/^(-?\d+)\/(-?\d+)$/);
    if (frac) {
      const den = Number(frac[2]);
      if (den === 0) return null;
      return Number(frac[1]) / den;
    }
    return null;
  }

  function answersMatch(given, correct, format) {
    const a = String(given || "").trim();
    const b = String(correct || "").trim();
    if (!a) return false;
    if (format === "mcq") return a.toUpperCase() === b.toUpperCase();
    const left = parseNumeric(a);
    const accepted = b.split("|").map((part) => part.trim()).filter(Boolean);
    if (left === null) return accepted.some((part) => part.toLowerCase() === a.toLowerCase());
    return accepted.some((part) => {
      const right = parseNumeric(part);
      if (right === null) return part.toLowerCase() === a.toLowerCase();
      return Math.abs(left - right) < 1e-6 || Math.abs(left - right) / Math.max(1, Math.abs(right)) < 1e-4;
    });
  }

  global.NorthstarScoring = { estimateSectionScore, routeModule2, masteryFrom, answersMatch };
})(window);
