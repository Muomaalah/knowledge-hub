/* Quiz — setup, running, and results. Auto-generates a question bank, optionally
   augments with AI, logs every attempt to ANALYTICS for improvement tracking. */
const { useState: useStateQ, useEffect: useEffectQ, useMemo: useMemoQ, useRef: useRefQ } = React;
const KEYS = ["A", "B", "C", "D", "E"];

function Quiz({ subject, topic, cards, distractorScope, backTo, go, onUpdated }) {
  const [phase, setPhase] = useStateQ("setup");
  // default to the FULL bank — every generated + adopted question
  const maxCount = QUIZ.countPossible(cards);
  const [count, setCount] = useStateQ(maxCount);
  const [useAI, setUseAI] = useStateQ(false);
  const [aiState, setAiState] = useStateQ("idle"); // idle | loading | error
  const [bank, setBank] = useStateQ([]);
  const accentVars = { "--accent": subject.accent, "--accent-soft": subject.accentSoft };

  async function start() {
    let qs = QUIZ.generateBank(cards, distractorScope, { limit: count });
    if (useAI && topic && topic.concept) {
      setAiState("loading");
      try {
        const extra = await QUIZ.aiGenerate(topic, subject, Math.min(6, count));
        qs = QUIZ.shuffle(extra.concat(qs)).slice(0, count);
        setAiState("idle");
      } catch (e) {
        setAiState("error");
      }
    }
    if (!qs.length) return;
    setBank(qs);
    setPhase("running");
  }

  return (
    <div className="wrap fade" style={accentVars}>
      <button className="backlink" onClick={() => go(backTo)}><Icon name="arrowL" size={16} /> Exit quiz</button>
      {phase === "setup" && (
        <QuizSetup subject={subject} topic={topic} count={count} setCount={setCount}
          maxCount={maxCount} useAI={useAI} setUseAI={setUseAI} aiState={aiState}
          poolSize={cards.length} onStart={start} />
      )}
      {phase === "running" && (
        <QuizRun key={bank.map(q=>q.id).join(",")} bank={bank} subject={subject} topic={topic}
          scope={topic ? "topic" : "subject"} go={go} backTo={backTo}
          onFinish={onUpdated} onRetry={() => setPhase("setup")} />
      )}
    </div>
  );
}

function QuizSetup({ subject, topic, count, setCount, maxCount, useAI, setUseAI, aiState, poolSize, onStart }) {
  const counts = [5, 10, 20, 30].filter(c => c < maxCount);
  counts.push(maxCount); // "everything" — the default
  return (
    <div className="quiz-setup fade">
      <div className="eyebrow" style={{ color: subject.accent }}>{subject.name}{topic ? " · " + topic.name : " · All topics"}</div>
      <h1 className="title" style={{ fontSize: 34, marginBottom: 8 }}>Quiz yourself</h1>
      <p className="lede" style={{ margin: "0 auto 26px" }}>Auto-generated multiple-choice, fill-the-blank and true/false questions. Every answer is tracked so you can watch your accuracy climb.</p>
      <div className="setup-card">
        <div className="setup-row">
          <label>How many questions?</label>
          <div className="seg-choice">
            {[...new Set(counts)].sort((a,b)=>a-b).map(c => (
              <button key={c} className={count === c ? "on" : ""} onClick={() => setCount(c)}>{c}</button>
            ))}
          </div>
        </div>
        {topic && topic.concept && (
          <div className="ai-row">
            <div className="ico"><Icon name="spark" size={19} /></div>
            <div className="t"><b>Add AI-generated questions</b>Claude writes fresh, harder questions from this topic and mixes them in.</div>
            <Toggle on={useAI} onChange={setUseAI} />
          </div>
        )}
        <button className="btn primary lg" style={{ width: "100%", marginTop: 24 }}
          onClick={onStart} disabled={aiState === "loading"}>
          {aiState === "loading"
            ? <><Spinner /> Generating questions…</>
            : <><Icon name="target" size={18} /> Start quiz</>}
        </button>
        {aiState === "error" && <p style={{ color: "#B23A48", fontSize: 13, marginTop: 12, marginBottom: 0 }}>Couldn’t reach AI — starting with the generated bank instead.</p>}
        <p style={{ fontSize: 12.5, color: "var(--ink-faint)", marginTop: 14, marginBottom: 0 }}>{poolSize} cards in this set · questions reshuffle every attempt</p>
      </div>
    </div>
  );
}

function Toggle({ on, onChange }) {
  return (
    <button onClick={() => onChange(!on)} style={{
      flex: "none", width: 46, height: 27, borderRadius: 999, border: "none",
      background: on ? subjectAccentFallback() : "var(--line-strong)", position: "relative", transition: "background .2s",
      ...(on ? { background: "var(--accent)" } : {})
    }}>
      <span style={{ position: "absolute", top: 3, left: on ? 22 : 3, width: 21, height: 21, borderRadius: "50%", background: "#fff", transition: "left .2s", boxShadow: "0 1px 3px rgba(0,0,0,.25)" }} />
    </button>
  );
}
function subjectAccentFallback() { return "var(--accent)"; }
function Spinner() {
  return <span style={{ display: "inline-block", width: 16, height: 16, border: "2.5px solid rgba(255,255,255,.4)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin .7s linear infinite" }} />;
}

function QuizRun({ bank, subject, topic, scope, go, backTo, onFinish, onRetry }) {
  const [idx, setIdx] = useStateQ(0);
  const [chosen, setChosen] = useStateQ(null);
  const [answers, setAnswers] = useStateQ([]); // {q, correct}
  const startRef = useRefQ(Date.now());
  const qStartRef = useRefQ(Date.now());
  const [elapsed, setElapsed] = useStateQ(0);
  const loggedRef = useRefQ(false);

  useEffectQ(() => {
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - startRef.current) / 1000)), 1000);
    return () => clearInterval(t);
  }, []);

  const q = bank[idx];
  const done = idx >= bank.length;
  const correctCount = answers.filter(a => a.correct).length;

  function pick(optId) {
    if (chosen !== null) return;
    const opt = q.options.find(o => o.id === optId);
    const correct = !!opt.correct;
    setChosen(optId);
    const ms = Date.now() - qStartRef.current;
    ANALYTICS.logAttempt({ subjectId: q.subjectId, topicId: q.topicId, qType: q.type, correct, ms });
    setAnswers(a => [...a, { q, correct, chosenId: optId }]);
  }
  function next() {
    setChosen(null);
    qStartRef.current = Date.now();
    setIdx(i => i + 1);
  }

  useEffectQ(() => {
    const onKey = (e) => {
      if (done) return;
      if (chosen === null) {
        const i = KEYS.indexOf(e.key.toUpperCase());
        if (i >= 0 && i < q.options.length) pick(q.options[i].id);
      } else if (e.key === "Enter" || e.code === "Space") { e.preventDefault(); next(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chosen, idx, done]);

  // log session once when finished
  useEffectQ(() => {
    if (done && !loggedRef.current && answers.length) {
      loggedRef.current = true;
      const byType = {};
      answers.forEach(a => { byType[a.q.type] = byType[a.q.type] || { t: 0, c: 0 }; byType[a.q.type].t++; if (a.correct) byType[a.q.type].c++; });
      ANALYTICS.logSession({ subjectId: subject.id, scope, total: answers.length, correct: correctCount, durationMs: Date.now() - startRef.current, byType });
      SRS.markStudiedToday && SRS.markStudiedToday();
      onFinish && onFinish();
    }
  }, [done]);

  if (done) return <QuizResults answers={answers} subject={subject} go={go} backTo={backTo} onRetry={onRetry} durationS={elapsed} />;

  const pct = Math.round((idx / bank.length) * 100);
  const mm = String(Math.floor(elapsed / 60)).padStart(1, "0"), ss = String(elapsed % 60).padStart(2, "0");

  return (
    <div className="quiz-stage">
      <div className="quiz-top">
        <span className="quiz-score">Q{idx + 1}/{bank.length}</span>
        <div className="review-progress"><i style={{ width: pct + "%" }} /></div>
        <span className="quiz-score"><b>{correctCount}</b> right</span>
      </div>
      <div className="qcard">
        <div className="qcard-head">
          <span className="qtype"><span className="dot" />{q.type === "mcq" ? "Multiple choice" : q.type === "cloze" ? "Fill the blank" : "True or false"}{q.source === "ai" ? " · AI" : q.source === "nlm" ? " · NotebookLM" : ""}</span>
          <span className="qtopic">{q.topicName} · {mm}:{ss}</span>
        </div>
        <div className="qbody">
          {q.promptLead && <div className="qlead">{q.promptLead}</div>}
          <p className="qprompt">{renderPrompt(q.prompt)}</p>
          {q.type === "truefalse" && (
            <div className="qclaim"><div className="qclaim-lab">Claim</div>{q.claim}</div>
          )}
          <div className="qoptions">
            {q.options.map((o, i) => {
              let cls = "qopt" + (q.type === "truefalse" ? " tf" : "");
              if (chosen !== null) {
                if (o.correct) cls += " correct";
                else if (o.id === chosen) cls += " wrong";
                else cls += " dim";
              }
              return (
                <button key={o.id} className={cls} disabled={chosen !== null} onClick={() => pick(o.id)}>
                  {q.type !== "truefalse" && <span className="key">{KEYS[i]}</span>}
                  <span>{o.text}</span>
                  {chosen !== null && o.correct && <span className="mark"><Icon name="check" size={18} stroke={2.2} style={{ color: "#2C7A4B" }} /></span>}
                </button>
              );
            })}
          </div>
          {chosen !== null && (
            <div className="qexplain fade">
              <div className="lab">Why</div>
              <p>{q.explanation}</p>
            </div>
          )}
        </div>
        {chosen !== null && (
          <div className="qfoot">
            <span className={"qverdict " + (answers[answers.length-1]?.correct ? "ok" : "no")}>
              <Icon name={answers[answers.length-1]?.correct ? "check" : "arrowR"} size={18} stroke={2.2} />
              {answers[answers.length-1]?.correct ? "Correct" : "Not quite"}
            </span>
            <button className="btn primary" style={{ marginLeft: "auto" }} onClick={next}>
              {idx + 1 === bank.length ? "See results" : "Next question"} <Icon name="arrowR" size={16} />
            </button>
          </div>
        )}
      </div>
      <p className="fc-hint" style={{ textAlign: "center", marginTop: 16 }}>
        {chosen === null ? "Pick an answer — keys A–D" : "Enter for next"}
      </p>
    </div>
  );
}

function renderPrompt(text) {
  // render ‗‗‗‗ as a styled blank
  const parts = String(text).split("‗‗‗‗");
  if (parts.length === 1) return text;
  return parts.flatMap((p, i) => i === 0 ? [p] : [<span key={i} className="blank">＿＿＿</span>, p]);
}

function QuizResults({ answers, subject, go, backTo, onRetry, durationS }) {
  const total = answers.length, correct = answers.filter(a => a.correct).length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const misses = answers.filter(a => !a.correct);
  const imp = ANALYTICS.improvement();
  const grade = pct >= 90 ? "Excellent recall" : pct >= 75 ? "Solid — keep going" : pct >= 50 ? "Getting there" : "Worth another pass";
  const mm = Math.floor(durationS / 60), ss = durationS % 60;
  let delta = null;
  if (imp && Math.abs(imp.delta) >= 0.005) delta = imp.delta;

  return (
    <div className="quiz-stage fade">
      <div className="result-hero">
        <div className="result-score">{pct}<small>%</small></div>
        <div className="result-grade">{grade}</div>
        {delta !== null && (
          <span className={"result-delta " + (delta > 0 ? "up" : "down")}>
            <Icon name="bolt" size={14} /> {delta > 0 ? "+" : ""}{Math.round(delta * 100)} pts vs your recent average
          </span>
        )}
      </div>
      <div className="result-breakdown">
        <div className="rb"><b>{correct}/{total}</b><span>Correct</span></div>
        <div className="rb"><b style={{ color: subject.accent }}>{pct}%</b><span>Accuracy</span></div>
        <div className="rb"><b>{mm}:{String(ss).padStart(2,"0")}</b><span>Time</span></div>
      </div>
      {misses.length > 0 && (
        <div className="panel" style={{ marginTop: 0 }}>
          <h3>Review your misses</h3>
          <p className="ph-sub">{misses.length} to revisit — these are now weighted in your progress.</p>
          <div className="miss-list">
            {misses.map((m, i) => (
              <div className="miss" key={i}>
                <div className="q">{String(m.q.prompt).replace(/‗‗‗‗/g, "＿＿")}</div>
                <div className="a">{m.q.explanation}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 26 }}>
        <button className="btn ghost" onClick={() => go({ name: "progress" })}><Icon name="grid" size={16} /> View progress</button>
        <button className="btn ghost" onClick={onRetry}>New quiz</button>
        <button className="btn primary" onClick={() => go(backTo)}>Done</button>
      </div>
    </div>
  );
}

window.Quiz = Quiz;