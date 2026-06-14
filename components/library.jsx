/* Library home, SubjectView (resources), ResourceView (sections). */
const { useState: useStateL, useEffect: useEffectL } = React;

function AddMaterial() {
  return (
    <div className="lib-add">
      <div className="ico"><Icon name="layers" size={20} /></div>
      <div className="t">
        <b>Add your own material</b>
        Drop documents into the <code>materials/</code> folder and ask Claude to process them —
        each becomes a resource, distilled section-by-section with layered digests, diagrams and flashcards.
      </div>
    </div>
  );
}

function DailyGoalCard({ }) {
  const today = GAMIFY.todayXP(), goal = GAMIFY.goal();
  const pct = Math.min(100, Math.round((today / goal) * 100));
  const lvl = GAMIFY.level();
  return (
    <div className="stat-card" style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 16 }}>
      <ProgressRing pct={pct} size={56} color="#C2671C" />
      <div>
        <div className="big" style={{ fontSize: 26 }}>{today}<span style={{ fontSize: 15, color: "var(--ink-faint)" }}>/{goal} XP</span></div>
        <div className="lab">Daily goal · Level {lvl.level}</div>
      </div>
    </div>
  );
}

/* ---------- Dashboard / Library home ---------- */
function Dashboard({ state, go, streak, newLimit = 12 }) {
  const subjects = window.STUDY_DATA.subjects;
  const cards = allCards();
  const total = SRS.stats(state, cards);
  const cappedNew = Math.min(total.new, newLimit);
  const masteredPct = total.total ? Math.round((total.mature / total.total) * 100) : 0;

  return (
    <div className="wrap fade">
      <div className="hero">
        <div className="hero-main">
          <div className="eyebrow">Today’s review</div>
          {total.due + cappedNew > 0 ? (
            <>
              <h1><span className="hero-due-n">{total.due + cappedNew}</span> cards waiting</h1>
              <p>{total.due} due for review · {cappedNew} new to learn. A short session keeps everything scheduled and fresh.</p>
              <button className="btn primary lg" onClick={() => go({ name: "review", scope: "all" })}>
                <Icon name="bolt" size={18} /> Start daily review
              </button>
            </>
          ) : (
            <>
              <h1>All caught up</h1>
              <p>Nothing is due right now. Open a subject to learn something new, or come back tomorrow.</p>
              <button className="btn primary lg" onClick={() => document.getElementById("subjects")?.scrollIntoView({ behavior: "smooth" })}>
                <Icon name="book" size={18} /> Browse the library
              </button>
            </>
          )}
        </div>
        <div className="hero-aside">
          <div className="stat-card">
            <div className="big" style={{ color: "#C2671C" }}>{streak}<span style={{ fontSize: 18 }}>&nbsp;day{streak === 1 ? "" : "s"}</span></div>
            <div className="lab">Study streak</div>
            <div className="streak-dots">
              {Array.from({ length: 7 }).map((_, i) => <i key={i} className={i < Math.min(streak, 7) ? "on" : ""} />)}
            </div>
          </div>
          <DailyGoalCard />
        </div>
      </div>

      <div className="section-label" id="subjects">
        <h2>Library</h2><span className="count">{subjects.length} subjects</span><div className="rule" />
      </div>
      <div className="grid subjects">
        {subjects.map(s => {
          const sc = SRS.stats(state, subjectCards(s));
          const nRes = (s.resources || []).length;
          const nSec = (s.resources || []).reduce((a, r) => a + (r.sections || []).length, 0);
          return (
            <div key={s.id} className="card click subj" onClick={() => go({ name: "subject", subjectId: s.id })}
              style={{ "--accent": s.accent, "--accent-soft": s.accentSoft }}>
              <div className="subj-top">
                <div className="subj-glyph" style={{ background: s.accent }}><Icon name={s.glyph} size={24} /></div>
                <div>
                  <div className="subj-tag" style={{ color: s.accent }}>{s.tag}</div>
                  <h3 className="subj-name">{s.name}</h3>
                </div>
              </div>
              <p className="subj-blurb">{s.blurb}</p>
              <div className="subj-foot">
                <div className="metric"><span className="n due">{sc.due + sc.new}</span><span className="l">To study</span></div>
                <div className="metric"><span className="n">{nRes || "—"}</span><span className="l">Resource{nRes === 1 ? "" : "s"}</span></div>
                <div className="metric"><span className="n">{nSec}</span><span className="l">Sections</span></div>
                <span className="go" style={{ color: s.accent }}>Open <Icon name="arrowR" size={16} /></span>
              </div>
            </div>
          );
        })}
      </div>
      <AddMaterial />
    </div>
  );
}

/* ---------- Subject view: list resources ---------- */
function SubjectView({ subject, state, go }) {
  const [tab, setTab] = useStateL("resources");
  const [mapIdx, setMapIdx] = useStateL(0);
  const sc = SRS.stats(state, subjectCards(subject));
  const accentVars = { "--accent": subject.accent, "--accent-soft": subject.accentSoft };
  const hasMaps = (subject.maps || []).length > 0;
  const resources = subject.resources || [];

  return (
    <div className="wrap fade" style={accentVars}>
      <button className="backlink" onClick={() => go({ name: "home" })}><Icon name="arrowL" size={16} /> Library</button>
      <div className="page-head">
        <div className="eyebrow" style={{ color: subject.accent }}>{subject.tag}</div>
        <h1 className="title">{subject.name}</h1>
        <p className="lede">{subject.blurb}</p>
        <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap" }}>
          <button className="btn primary" onClick={() => go({ name: "review", scope: "subject", subjectId: subject.id })}>
            <Icon name="bolt" size={17} /> Study {sc.due + sc.new > 0 ? `${sc.due + sc.new} cards` : "subject"}
          </button>
          <button className="btn ghost" onClick={() => go({ name: "quiz", subjectId: subject.id })}>
            <Icon name="target" size={17} /> Quiz me
          </button>
          <span className="pill-stat"><Icon name="book" size={15} /> {resources.length} resource{resources.length === 1 ? "" : "s"}</span>
          <span className="pill-stat"><Icon name="cards" size={15} /> {sc.total} cards</span>
          <span className="pill-stat"><Icon name="target" size={15} /> <b>{sc.mature}</b> mastered</span>
        </div>
      </div>

      <div className="tabs">
        <button className={"tab" + (tab === "resources" ? " active" : "")} onClick={() => setTab("resources")}>Resources</button>
        {hasMaps && <button className={"tab" + (tab === "map" ? " active" : "")} onClick={() => setTab("map")}>Mind map</button>}
      </div>

      {tab === "resources" && (
        resources.length === 0 ? (
          <div className="empty">
            <div className="ico"><Icon name="book" size={40} /></div>
            <p style={{ fontSize: 16, color: "var(--ink-soft)", maxWidth: "42ch", margin: "0 auto 16px" }}>
              No resources here yet. Drop a document into <code>materials/</code> and ask Claude to distill it into this subject.
            </p>
          </div>
        ) : (
          <div className="grid" style={{ gap: 14 }}>
            {resources.map(r => {
              const rc = SRS.stats(state, resourceCards(subject, r));
              const pct = resourceProgress(state, subject, r);
              const nSec = (r.sections || []).length;
              return (
                <div key={r.id} className="card click res-card" onClick={() => go({ name: "resource", subjectId: subject.id, resourceId: r.id })}>
                  <div className="res-top">
                    <div className="subj-glyph" style={{ background: subject.accent, width: 40, height: 40, borderRadius: 11 }}>
                      <Icon name={r.kind === "book" ? "book" : "doc"} size={20} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="res-kind">{r.kind === "book" ? "Book" : r.kind === "pdf" ? "Document" : (r.kind || "Resource")}</div>
                      <h3 className="res-title">{r.title}</h3>
                      {r.author && <div className="res-author">{r.author}</div>}
                    </div>
                    <ProgressRing pct={pct} color={subject.accent} />
                  </div>
                  {r.blurb && <p className="res-blurb">{r.blurb}</p>}
                  <div className="res-foot">
                    <div className="metric"><span className="n due">{rc.due + rc.new}</span><span className="l">To study</span></div>
                    <div className="metric"><span className="n">{nSec}</span><span className="l">Sections</span></div>
                    <div className="metric"><span className="n">{rc.total}</span><span className="l">Cards</span></div>
                    <span className="go" style={{ color: subject.accent, marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600 }}>Open <Icon name="arrowR" size={16} /></span>
                  </div>
                </div>
              );
            })}
          </div>
        )
      )}

      {tab === "map" && hasMaps && (
        <div>
          {subject.maps.length > 1 && (
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
              {subject.maps.map((m, i) => (
                <button key={m.id} className={"chip" + (i === mapIdx ? "" : " muted")}
                  style={{ border: "none", cursor: "pointer" }} onClick={() => setMapIdx(i)}>
                  <Icon name={m.kind === "tree" ? "layers" : "map"} size={13} /> {m.title}
                </button>
              ))}
            </div>
          )}
          {(subject.maps[mapIdx] || subject.maps[0]).kind === "tree"
            ? <TreeMindMap map={subject.maps[mapIdx] || subject.maps[0]} accent={subject.accent} />
            : <MindMap map={subject.maps[mapIdx] || subject.maps[0]} accent={subject.accent} />}
        </div>
      )}
    </div>
  );
}

/* ---------- In-app asset viewer (PDF / image / markdown) ---------- */
function AssetViewer({ asset, onClose }) {
  useEffectL(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, []);
  const isImg = /\.(png|jpe?g|webp|gif|svg)$/i.test(asset.href);
  // Portal to <body>: the page's fadeUp animation (fill-mode both, animates
  // transform) makes .wrap a containing block for position:fixed in Chrome,
  // which would pin the overlay to the page instead of the screen.
  return ReactDOM.createPortal(
    <div className="av-backdrop" onClick={onClose}>
      <div className="av-panel" onClick={(e) => e.stopPropagation()}>
        <div className="av-head">
          <span className="av-title"><Icon name={asset.icon || "doc"} size={16} /> {asset.label}{asset.note ? <span className="av-note"> · {asset.note}</span> : null}</span>
          <a className="btn subtle" href={asset.href} target="_blank" rel="noopener">Open in new tab</a>
          <button className="btn ghost" onClick={onClose}><Icon name="arrowL" size={15} /> Close</button>
        </div>
        <div className="av-body">
          {isImg
            ? <img src={asset.href} alt={asset.label} />
            : <iframe title={asset.label} src={asset.href} />}
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ---------- Resource view: list each section ---------- */
function ResourceView({ subject, resource, state, go }) {
  const [viewing, setViewing] = useStateL(null);
  const accentVars = { "--accent": subject.accent, "--accent-soft": subject.accentSoft };
  const sections = resource.sections || [];
  const rc = SRS.stats(state, resourceCards(subject, resource));
  const totalMin = sections.reduce((a, s) => a + (s.digests || []).reduce((b, d) => b + (d.minutes || 0), 0), 0);

  return (
    <div className="wrap fade" style={accentVars}>
      <button className="backlink" onClick={() => go({ name: "subject", subjectId: subject.id })}><Icon name="arrowL" size={16} /> {subject.name}</button>
      <div className="page-head">
        <div className="eyebrow" style={{ color: subject.accent }}>{resource.kind === "book" ? "Book" : "Document"} · {subject.name}</div>
        <h1 className="title">{resource.title}</h1>
        {resource.author && <p className="lede" style={{ marginTop: 8 }}>{resource.author}</p>}
        {resource.blurb && <p className="lede">{resource.blurb}</p>}
        <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap" }}>
          <button className="btn primary" onClick={() => go({ name: "review", scope: "resource", subjectId: subject.id, resourceId: resource.id })}>
            <Icon name="bolt" size={17} /> Study {rc.due + rc.new > 0 ? `${rc.due + rc.new} cards` : "resource"}
          </button>
          <button className="btn ghost" onClick={() => go({ name: "quiz", subjectId: subject.id, resourceId: resource.id })}>
            <Icon name="target" size={17} /> Quiz this resource
          </button>
          <span className="pill-stat"><Icon name="layers" size={15} /> {sections.length} sections</span>
          {totalMin > 0 && <span className="pill-stat"><Icon name="clock" size={15} /> ~{totalMin} min of digests</span>}
        </div>
      </div>

      {(resource.assets || []).length > 0 && (
        <>
          <div className="section-label"><h2>Study materials</h2><span className="count">{resource.assets.length}</span><div className="rule" /></div>
          <div className="asset-row-wrap">
            {resource.assets.map((a, i) => (
              <button key={i} className="asset-chip" onClick={() => setViewing(a)}>
                <span className="ac-ico"><Icon name={a.icon || (a.kind === "slides" ? "grid" : a.kind === "infographic" ? "map" : a.kind === "mindmap" ? "spark" : "doc")} size={17} /></span>
                <span className="ac-t"><b>{a.label}</b>{a.note && <span>{a.note}</span>}</span>
                <Icon name="eye" size={15} style={{ color: "var(--ink-faint)" }} />
              </button>
            ))}
          </div>
          {viewing && <AssetViewer asset={viewing} onClose={() => setViewing(null)} />}
        </>
      )}

      <div className="section-label"><h2>Sections</h2><span className="count">{sections.length}</span><div className="rule" /></div>
      <div className="grid" style={{ gap: 12 }}>
        {sections.map((s, i) => {
          const li = sectionLayerInfo(subject, s);
          const pct = sectionProgress(state, subject, s);
          return (
            <div key={s.id} className="section-row" onClick={() => go({ name: "section", subjectId: subject.id, resourceId: resource.id, sectionId: s.id })}>
              <div className="section-num">{i + 1}</div>
              <div>
                <h3 className="section-name">{s.name}</h3>
                <p className="section-sum">{s.summary}</p>
                <div className="layerdots">
                  {Array.from({ length: li.total }).map((_, k) => <i key={k} className={k < li.unlocked ? "on" : ""} />)}
                  <span className="ld-label">{li.unlocked}/{li.total} digest layers</span>
                </div>
              </div>
              <ProgressRing pct={pct} color={subject.accent} />
            </div>
          );
        })}
      </div>
      {resource.sourceMeta && (
        <p className="source-note" style={{ maxWidth: 760 }}>
          <Icon name="book" size={15} style={{ flex: "none", marginTop: 1, color: "var(--ink-faint)" }} />
          <span>Source: {resource.sourceMeta}</span>
        </p>
      )}
    </div>
  );
}

window.Dashboard = Dashboard;
window.SubjectView = SubjectView;
window.ResourceView = ResourceView;
window.AssetViewer = AssetViewer;
