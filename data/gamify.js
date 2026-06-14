/* Gamification store — unlocked digest layers, XP, daily totals. Persists to
   localStorage. Depends on SRS.todayStart (load srs.js first). Pure data. */
(function () {
  const UKEY = "study_unlocks_v1";
  const XKEY = "study_xp_v1";
  const GOAL_DEFAULT = 60; // daily XP goal

  function load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function today() { return (window.SRS ? SRS.todayStart() : new Date().setHours(0, 0, 0, 0)); }

  function unlocks() { return load(UKEY, {}); }
  function unlockedCount(sectionGid) { return unlocks()[sectionGid] || 0; }
  function setUnlocked(sectionGid, n) {
    const u = unlocks();
    if ((u[sectionGid] || 0) < n) { u[sectionGid] = n; localStorage.setItem(UKEY, JSON.stringify(u)); }
    return u[sectionGid];
  }

  function xp() { return load(XKEY, { total: 0, days: {} }); }
  function addXP(n, reason) {
    const x = xp();
    x.total = (x.total || 0) + n;
    const t = today();
    x.days = x.days || {};
    x.days[t] = (x.days[t] || 0) + n;
    localStorage.setItem(XKEY, JSON.stringify(x));
    try { window.dispatchEvent(new CustomEvent("xpchange", { detail: { amount: n, reason, total: x.total } })); } catch (e) {}
    return x;
  }
  function totalXP() { return xp().total || 0; }
  function todayXP() { return (xp().days || {})[today()] || 0; }
  function goal() { return GOAL_DEFAULT; }

  // Level curve: gentle — level n needs 100*n cumulative-ish; surface a simple level.
  function level() {
    const t = totalXP();
    let lvl = 1, need = 100, acc = 0;
    while (acc + need <= t) { acc += need; lvl++; need = Math.round(need * 1.35); }
    return { level: lvl, intoLevel: t - acc, levelNeed: need };
  }

  window.GAMIFY = { unlockedCount, setUnlocked, addXP, totalXP, todayXP, goal, level, xp };
})();
