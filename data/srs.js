/* Spaced-repetition scheduler — a compact SM-2 variant.
   Persists per-card state to localStorage. Pure logic, no DOM. */
(function () {
  const KEY = "study_srs_v1";
  const DAY = 86400000;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  }
  function save(state) { localStorage.setItem(KEY, JSON.stringify(state)); }

  function startOfDay(t) { const d = new Date(t); d.setHours(0,0,0,0); return d.getTime(); }
  function todayStart() { return startOfDay(Date.now()); }

  // default per-card record
  function fresh() {
    return { ease: 2.5, interval: 0, reps: 0, due: todayStart(), last: null, lapses: 0 };
  }

  function get(state, id) { return state[id] ? { ...fresh(), ...state[id] } : fresh(); }

  function isNew(rec) { return rec.reps === 0 && rec.last === null; }
  function isDue(rec, atDay) {
    return rec.due <= (atDay ?? todayStart());
  }

  /* grade: 0 again, 1 hard, 2 good, 3 easy */
  function review(state, id, grade) {
    const rec = get(state, id);
    rec.last = Date.now();
    if (grade === 0) {
      rec.reps = 0;
      rec.lapses += 1;
      rec.ease = Math.max(1.3, rec.ease - 0.2);
      rec.interval = 0; // relearn today
      rec.due = todayStart();
    } else {
      rec.reps += 1;
      // ease adjustment
      if (grade === 1) rec.ease = Math.max(1.3, rec.ease - 0.15);
      else if (grade === 3) rec.ease = rec.ease + 0.12;
      // interval growth
      let nextInt;
      if (rec.reps === 1) nextInt = grade === 1 ? 1 : grade === 3 ? 3 : 1;
      else if (rec.reps === 2) nextInt = grade === 1 ? 3 : grade === 3 ? 7 : 4;
      else {
        const mult = grade === 1 ? 1.25 : grade === 3 ? rec.ease * 1.2 : rec.ease;
        nextInt = Math.round(Math.max(1, rec.interval) * mult);
      }
      rec.interval = Math.max(1, nextInt);
      rec.due = todayStart() + rec.interval * DAY;
    }
    state[id] = rec;
    save(state);
    return rec;
  }

  // build a queue of card-ids for a set of {id} cards: due + new
  function queue(state, cards, opts) {
    const newLimit = (opts && opts.newLimit != null) ? opts.newLimit : 12;
    const t = todayStart();
    const due = [], fresh_ = [];
    for (const c of cards) {
      const rec = get(state, c.id);
      if (isNew(rec)) fresh_.push(c.id);
      else if (isDue(rec, t)) due.push(c.id);
    }
    return due.concat(fresh_.slice(0, newLimit));
  }

  function stats(state, cards) {
    const t = todayStart();
    let dueCount = 0, newCount = 0, learned = 0, mature = 0;
    for (const c of cards) {
      const rec = get(state, c.id);
      if (isNew(rec)) { newCount++; }
      else {
        if (isDue(rec, t)) dueCount++;
        if (rec.reps >= 1) learned++;
        if (rec.interval >= 21) mature++;
      }
    }
    return { total: cards.length, due: dueCount, new: newCount, learned, mature };
  }

  // streak tracking: array of day-timestamps studied
  const SKEY = "study_streak_v1";
  function loadDays() { try { return JSON.parse(localStorage.getItem(SKEY)) || []; } catch (e) { return []; } }
  function markStudiedToday() {
    const days = loadDays(); const t = todayStart();
    if (!days.includes(t)) { days.push(t); localStorage.setItem(SKEY, JSON.stringify(days)); }
  }
  function streak() {
    const days = loadDays().sort((a,b)=>b-a);
    if (!days.length) return 0;
    let s = 0; let cursor = todayStart();
    const set = new Set(days);
    // allow streak to count from today or yesterday
    if (!set.has(cursor)) cursor -= DAY;
    while (set.has(cursor)) { s++; cursor -= DAY; }
    return s;
  }

  function nextDueLabel(rec) {
    if (isNew(rec)) return "New";
    const days = Math.round((rec.due - todayStart()) / DAY);
    if (days <= 0) return "Due now";
    if (days === 1) return "1 day";
    if (days < 30) return days + " days";
    const m = Math.round(days/30);
    return m + (m === 1 ? " month" : " months");
  }

  window.SRS = {
    load, save, get, fresh, isNew, isDue, review, queue, stats,
    markStudiedToday, streak, nextDueLabel, todayStart, DAY
  };
})();