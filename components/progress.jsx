/* Progress — analytics dashboard: KPIs, accuracy trend over time,
   per-subject mastery, and session history. */
const { useMemo: useMemoP } = React;

function fmtWhen(ts) {
  const d = new Date(ts), now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  const yest = new Date(now - 86400000).toDateString() === d.toDateString();
  const time = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  if (sameDay) return "Today, " + time;
  if (yest) return "Yesterday, " + time;
  return d.toLocaleDateString([], { month: "short", day: "numeric" }) + ", " + time;
}

function TrendChart({ trend }) {
  const W = 760, H = 220, padL = 38, padR = 14, padT = 16, padB = 28;
  const n = trend.length;
  const xFor = i => padL + (n <= 1 ? 0 : (i / (n - 1)) * (W - padL - padR));
  const yFor = v => padT + (1 - v) * (H - padT - padB);
  const pts = trend.map((d, i) => [xFor(i), yFor(d.accuracy)]);
  const line = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = n > 1 ? `${line} L ${xFor(n-1)} ${yFor(0)} L ${xFor(0)} ${yFor(0)} Z` : "";
  const avg = trend.reduce((s, d) => s + d.accuracy, 0) / n;
  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`}>
      {[0, 0.25, 0.5, 0.75, 1].map(g => (
        <g key={g}>
          <line className="grid-line" x1={padL} x2={W - padR} y1={yFor(g)} y2={yFor(g)} />
          <text className="axis-label" x={padL - 8} y={yFor(g) + 4} textAnchor="end">{Math.round(g * 100)}</text>
        </g>
      ))}
      {n > 1 && <path className="area" d={area} />}
      {n > 1 && <path className="trend" d={line} />}
      {/* average reference */}
      <line x1={padL} x2={W - padR} y1={yFor(avg)} y2={yFor(avg)} stroke="var(--ink-faint)" strokeWidth="1" strokeDasharray="4 4" opacity=".6" />
      {pts.map((p, i) => <circle key={i} className="pt" cx={p[0]} cy={p[1]} r={n > 24 ? 2.5 : 4} />)}
      <text className="axis-label" x={padL} y={H - 6}>first session</text>
      <text className="axis-label" x={W - padR} y={H - 6} textAnchor="end">latest</text>
    </svg>
  );
}

function XpStrip() {
  const lvl = GAMIFY.level();
  const total = GAMIFY.totalXP(), today = GAMIFY.todayXP(), goal = GAMIFY.goal();
  const intoPct = Math.round((lvl.intoLevel / lvl.levelNeed) * 100);
  const goalPct = Math.min(100, Math.round((today / goal) * 100));
  return (
    <div className="prog-xp">
      <div className="px-level"><span className="px-badge">{lvl.level}</span>
        <div><div className="px-lab">Level {lvl.level}</div><div className="px-sub">{total} XP total</div></div></div>
      <div className="px-bars">
        <div className="px-bar-row"><span>To level {lvl.level + 1}</span><div className="gen-bar"><i style={{ width: intoPct + "%" }} /></div></div>
        <div className="px-bar-row"><span>Today’s goal · {today}/{goal} XP</span><div className="gen-bar"><i style={{ width: goalPct + "%", background: "#C2671C" }} /></div></div>
      </div>
    </div>
  );
}

function Progress({ go, tick }) {
  const data = useMemoP(() => ANALYTICS.load(), [tick]);
  const o = ANALYTICS.overall(data);
  const subjStats = ANALYTICS.bySubject(data);
  const trend = ANALYTICS.sessionTrend(data, 30);
  const imp = ANALYTICS.improvement(data);
  const days = ANALYTICS.daysActive(data);
  const subjects = window.STUDY_DATA.subjects;
  const recent = data.sessions.slice(-8).reverse();

  if (o.total === 0) {
    return (
      <div className="wrap fade">
        <div className="page-head">
          <div className="eyebrow">Your learning</div>
          <h1 className="title">Progress</h1>
        </div>
        <XpStrip />
        <div className="empty">
          <div className="ico"><Icon name="grid" size={40} /></div>
          <p style={{ fontSize: 17, color: "var(--ink-soft)", maxWidth: "44ch", margin: "0 auto 20px" }}>
            No quiz data yet. Take a quiz from any subject and your accuracy, improvement, and history will chart here.
          </p>
          <button className="btn primary" onClick={() => go({ name: "home" })}><Icon name="target" size={17} /> Pick a subject to quiz</button>
        </div>
      </div>
    );
  }

  const deltaPts = imp ? Math.round(imp.delta * 100) : 0;
  return (
    <div className="wrap fade">
      <div className="page-head">
        <div className="eyebrow">Your learning</div>
        <h1 className="title">Progress</h1>
        <p className="lede">Every quiz answer you give is tracked here, so you can see exactly where you’re improving and what still needs work.</p>
      </div>

      <XpStrip />

      <div className="prog-grid">
        <div className="kpi">
          <div className="lab">Questions answered</div>
          <div className="val">{o.total}</div>
          <div className="sub">across {o.sessions} quiz{o.sessions === 1 ? "" : "zes"}</div>
        </div>
        <div className="kpi">
          <div className="lab">Overall accuracy</div>
          <div className="val">{Math.round(o.accuracy * 100)}<small>%</small></div>
          <div className="sub">{o.correct} of {o.total} correct</div>
        </div>
        <div className="kpi">
          <div className="lab">Recent trend</div>
          <div className="val">{imp ? (deltaPts > 0 ? "+" : "") + deltaPts : "—"}{imp ? <small> pts</small> : ""}</div>
          <div className={"sub " + (imp ? (deltaPts > 0 ? "up" : deltaPts < 0 ? "down" : "") : "")}>
            {imp ? (deltaPts > 0 ? "improving vs earlier" : deltaPts < 0 ? "dipped vs earlier" : "holding steady") : "need more data"}
          </div>
        </div>
        <div className="kpi">
          <div className="lab">Days practised</div>
          <div className="val">{days}</div>
          <div className="sub">{SRS.streak()}-day streak</div>
        </div>
      </div>

      <div className="panel">
        <h3>Accuracy over time</h3>
        <p className="ph-sub">Score on each quiz, oldest to newest. The dashed line is your average.</p>
        {trend.length >= 2
          ? <TrendChart trend={trend} />
          : <p style={{ color: "var(--ink-faint)", fontSize: 14, padding: "20px 0" }}>Take one more quiz to start the trend line.</p>}
      </div>

      <div className="panel">
        <h3>Mastery by subject</h3>
        <p className="ph-sub">Quiz accuracy in each folder. Aim to lift every bar past 80%.</p>
        {subjects.map(s => {
          const st = subjStats[s.id];
          const acc = st ? Math.round(st.accuracy * 100) : 0;
          return (
            <div className="sbar-row" key={s.id}>
              <div className="sbar-name"><i style={{ background: s.accent }} />{s.name}</div>
              <div className="sbar-track"><i style={{ width: (st ? acc : 0) + "%", background: s.accent }} /></div>
              <div className="sbar-pct">{st ? acc + "%" : <small>—</small>}</div>
            </div>
          );
        })}
      </div>

      <div className="panel">
        <h3>Recent quizzes</h3>
        <p className="ph-sub">Your last sessions.</p>
        {recent.map((s, i) => {
          const acc = s.total ? Math.round((s.correct / s.total) * 100) : 0;
          const subj = subjects.find(x => x.id === s.subjectId);
          const good = acc >= 75;
          return (
            <div className="hist-row" key={i}>
              <div className="hist-when"><b>{subj ? subj.name : "Quiz"}</b> · {fmtWhen(s.ts)}</div>
              <div className="hist-acc">{s.correct}/{s.total}</div>
              <div className="hist-badge" style={{ background: good ? "#E8F4EC" : "#FBEAEC", color: good ? "#2C7A4B" : "#B23A48" }}>{acc}%</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
window.Progress = Progress;