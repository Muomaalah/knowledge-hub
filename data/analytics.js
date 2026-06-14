/* Analytics — records every quiz answer and session with timestamps, and
   computes improvement-over-time aggregates. Persists to localStorage. */
(function () {
  const KEY = "study_quiz_analytics_v1";
  const DAY = 86400000;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { attempts: [], sessions: [] }; }
    catch (e) { return { attempts: [], sessions: [] }; }
  }
  function save(d) { localStorage.setItem(KEY, JSON.stringify(d)); }

  function startOfDay(t) { const d = new Date(t); d.setHours(0,0,0,0); return d.getTime(); }

  // attempt: { subjectId, topicId, qType, correct, ms }
  function logAttempt(a) {
    const d = load();
    d.attempts.push({ ...a, ts: Date.now() });
    // cap history to keep storage sane
    if (d.attempts.length > 4000) d.attempts = d.attempts.slice(-4000);
    save(d);
  }
  // session: { subjectId, scope, total, correct, durationMs, byType }
  function logSession(s) {
    const d = load();
    d.sessions.push({ ...s, ts: Date.now() });
    if (d.sessions.length > 500) d.sessions = d.sessions.slice(-500);
    save(d);
  }

  function overall(d) {
    d = d || load();
    const total = d.attempts.length;
    const correct = d.attempts.filter(a => a.correct).length;
    return { total, correct, accuracy: total ? correct / total : 0, sessions: d.sessions.length };
  }

  function bySubject(d) {
    d = d || load();
    const m = {};
    d.attempts.forEach(a => {
      const k = a.subjectId || "?";
      (m[k] = m[k] || { total: 0, correct: 0 });
      m[k].total++; if (a.correct) m[k].correct++;
    });
    Object.values(m).forEach(v => v.accuracy = v.total ? v.correct / v.total : 0);
    return m;
  }

  function byTopic(d, subjectId) {
    d = d || load();
    const m = {};
    d.attempts.filter(a => !subjectId || a.subjectId === subjectId).forEach(a => {
      const k = a.topicId || "?";
      (m[k] = m[k] || { total: 0, correct: 0 });
      m[k].total++; if (a.correct) m[k].correct++;
    });
    Object.values(m).forEach(v => v.accuracy = v.total ? v.correct / v.total : 0);
    return m;
  }

  // accuracy per session in chronological order — the trend line
  function sessionTrend(d, n) {
    d = d || load();
    const s = d.sessions.slice(-(n || 30));
    return s.map(x => ({ ts: x.ts, accuracy: x.total ? x.correct / x.total : 0, total: x.total, subjectId: x.subjectId }));
  }

  // improvement: accuracy of recent half of attempts vs older half (windowed)
  function improvement(d, window) {
    d = d || load();
    const w = window || 40;
    const a = d.attempts;
    if (a.length < 8) return null;
    const recent = a.slice(-w);
    const prevEnd = a.length - recent.length;
    const prev = a.slice(Math.max(0, prevEnd - w), prevEnd);
    if (!prev.length) return null;
    const acc = arr => arr.filter(x => x.correct).length / arr.length;
    return { recent: acc(recent), prev: acc(prev), delta: acc(recent) - acc(prev), recentN: recent.length, prevN: prev.length };
  }

  function daysActive(d) {
    d = d || load();
    return new Set(d.attempts.map(a => startOfDay(a.ts))).size;
  }

  function reset() { save({ attempts: [], sessions: [] }); }

  window.ANALYTICS = { load, logAttempt, logSession, overall, bySubject, byTopic,
    sessionTrend, improvement, daysActive, reset, startOfDay };
})();