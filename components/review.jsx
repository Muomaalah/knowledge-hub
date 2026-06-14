/* Flashcard review session — flip, grade, schedule. */
const { useState: useStateR, useEffect: useEffectR, useMemo: useMemoR } = React;

function gradeIntervalLabel(state, id, grade) {
  // simulate without saving to preview the "next due"
  const copy = { ...state, [id]: state[id] ? { ...state[id] } : undefined };
  const tmp = JSON.parse(JSON.stringify(state));
  const before = SRS.get(tmp, id);
  // replicate review math lightly for label
  const rec = SRS.get(tmp, id);
  let days;
  if (grade === 0) days = 0;
  else {
    const reps = rec.reps + 1;
    if (reps === 1) days = grade === 1 ? 1 : grade === 3 ? 3 : 1;
    else if (reps === 2) days = grade === 1 ? 3 : grade === 3 ? 7 : 4;
    else {
      const mult = grade === 1 ? 1.25 : grade === 3 ? rec.ease * 1.2 : rec.ease;
      days = Math.round(Math.max(1, rec.interval) * mult);
    }
  }
  if (days <= 0) return "<10m";
  if (days === 1) return "1d";
  if (days < 30) return days + "d";
  const m = Math.round(days / 30);
  return m + "mo";
}

function ReviewSession({ cards, subject, title, state, onGrade, go, backTo, newLimit = 20 }) {
  const queue = useMemoR(() => {
    const q = SRS.queue(state, cards, { newLimit });
    // if nothing due/new, allow a free review of everything
    return q.length ? q : cards.map(c => c.id);
  }, []); // build once at session start
  const byId = useMemoR(() => Object.fromEntries(cards.map(c => [c.id, c])), [cards]);

  const [idx, setIdx] = useStateR(0);
  const [show, setShow] = useStateR(false);
  const [tally, setTally] = useStateR({ done: 0, again: 0 });
  const accent = subject ? subject.accent : "var(--accent)";
  const accentVars = subject ? { "--accent": subject.accent, "--accent-soft": subject.accentSoft } : {};

  const finished = idx >= queue.length;
  const card = finished ? null : byId[queue[idx]];

  useEffectR(() => {
    const onKey = (e) => {
      if (finished) return;
      if (e.code === "Space") { e.preventDefault(); setShow(s => !s); }
      else if (show && ["1","2","3","4"].includes(e.key)) {
        grade([0,1,2,3][+e.key - 1]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show, finished, idx]);

  function grade(g) {
    if (!card) return;
    onGrade(card.id, g);
    setTally(t => ({ done: t.done + 1, again: t.again + (g === 0 ? 1 : 0) }));
    if (g === 0) {
      // requeue near the end
      queue.push(card.id);
    }
    setShow(false);
    setIdx(i => i + 1);
  }

  if (finished) {
    return (
      <div className="wrap fade" style={accentVars}>
        <div className="review-stage">
          <div className="card done-card">
            <div className="done-emoji"><Icon name="check" size={30} stroke={2} /></div>
            <h2>Session complete</h2>
            <p>Nicely done. Everything you reviewed is rescheduled.</p>
            <div className="done-stats">
              <div className="s"><b>{tally.done}</b><span>Reviewed</span></div>
              <div className="s"><b style={{ color: accent }}>{Math.max(0, tally.done - tally.again)}</b><span>Recalled</span></div>
              <div className="s"><b>{SRS.streak()}</b><span>Day streak</span></div>
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button className="btn ghost" onClick={() => go(backTo)}><Icon name="arrowL" size={16} /> Back</button>
              <button className="btn primary" onClick={() => go({ name: "home" })}>Go to dashboard</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const pct = Math.round((idx / queue.length) * 100);
  const rec = SRS.get(state, card.id);

  return (
    <div className="wrap fade" style={accentVars}>
      <div className="review-stage">
        <div className="review-top">
          <button className="backlink" style={{ margin: 0 }} onClick={() => go(backTo)}><Icon name="arrowL" size={16} /> Exit</button>
          <div className="review-progress"><i style={{ width: pct + "%" }} /></div>
          <span className="review-count">{idx + 1} / {queue.length}</span>
        </div>

        <div className="flashcard">
          <div className="fc-band" style={{ background: accent }} />
          <div className="fc-body">
            <div className="fc-kind">{card.topicName}{SRS.isNew(rec) ? " · New" : ""}</div>
            <div className="fc-q">{card.q}</div>
            {show && <><div className="fc-sep" /><div className="fc-a">{card.a}</div></>}
          </div>
          <div className="fc-foot">
            {!show ? (
              <button className="btn primary lg" style={{ minWidth: 260 }} onClick={() => setShow(true)}>
                <Icon name="eye" size={17} /> Show answer
                <span className="fc-hint" style={{ color: "rgba(255,255,255,.7)", marginLeft: 4 }}>Space</span>
              </button>
            ) : (
              <div className="grade-row">
                <button className="grade again" onClick={() => grade(0)}>Again<span className="when">{gradeIntervalLabel(state, card.id, 0)}</span></button>
                <button className="grade hard" onClick={() => grade(1)}>Hard<span className="when">{gradeIntervalLabel(state, card.id, 1)}</span></button>
                <button className="grade good" onClick={() => grade(2)}>Good<span className="when">{gradeIntervalLabel(state, card.id, 2)}</span></button>
                <button className="grade easy" onClick={() => grade(3)}>Easy<span className="when">{gradeIntervalLabel(state, card.id, 3)}</span></button>
              </div>
            )}
          </div>
        </div>
        <p className="fc-hint" style={{ textAlign: "center", marginTop: 16 }}>
          {show ? "Rate your recall — keys 1–4" : "Try to recall, then reveal — Space"}
        </p>
      </div>
    </div>
  );
}
window.ReviewSession = ReviewSession;